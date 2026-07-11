from flask import Flask, request, jsonify

from mongo import document_chunks

from langchain_community.document_loaders import (
    PyPDFLoader
)

from langchain_text_splitters import (
    RecursiveCharacterTextSplitter
)

from langchain_huggingface import (
    HuggingFaceEmbeddings
)

import google.generativeai as genai
import os
from dotenv import load_dotenv

load_dotenv()

app = Flask(__name__)

@app.route("/", methods=["GET"])
def index():
    return jsonify({
        "message":
            "Welcome to the AI Service!"
    })  

# -----------------------
# Gemini
# -----------------------

genai.configure(
    api_key=os.getenv("GEMINI_API_KEY")
)

gemini_model = genai.GenerativeModel(
    "gemini-2.5-flash"
)

# -----------------------
# Embeddings
# -----------------------

embeddings = HuggingFaceEmbeddings(
    model_name=
    "sentence-transformers/all-MiniLM-L6-v2"
)

# -----------------------
# Text Splitter
# -----------------------

splitter = RecursiveCharacterTextSplitter(
    chunk_size=1000,
    chunk_overlap=200
)

@app.route("/ingest", methods=["POST"])
def ingest():

    data = request.get_json()

    company_id = data["companyId"]
    document_id = data["documentId"]
    file_path = data["filePath"]

    loader = PyPDFLoader(
        file_path
    )

    documents = loader.load()

    chunks = splitter.split_documents(
        documents
    )

    document_chunks.delete_many({
        "documentId": document_id
    })

    for index, chunk in enumerate(chunks):

        embedding = (
            embeddings.embed_query(
                chunk.page_content
            )
        )

        document_chunks.insert_one({
            "companyId": company_id,
            "documentId": document_id,
            "chunkIndex": index,
            "chunkText":
                chunk.page_content,
            "embedding":
                embedding
        })

    return jsonify({
        "success": True,
        "chunks": len(chunks)
    })

import numpy as np


def cosine_similarity(a, b):

    a = np.array(a)
    b = np.array(b)

    return np.dot(a, b) / (
        np.linalg.norm(a)
        * np.linalg.norm(b)
    )

def retrieve_chunks(
    company_id,
    question_embedding,
    top_k=5
):

    docs = list(
        document_chunks.find({
            "companyId":
                company_id
        })
    )

    scores = []

    for doc in docs:

        score = cosine_similarity(
            question_embedding,
            doc["embedding"]
        )

        scores.append(
            (score, doc)
        )

    scores.sort(
        key=lambda x: x[0],
        reverse=True
    )

    return [
        item[1]
        for item in scores[:top_k]
    ]

@app.route("/chat", methods=["POST"])
def chat():

    data = request.get_json()

    company_id = data["companyId"]

    question = data["question"]

    history = data.get(
        "history",
        []
    )

    history_text = ""

    for message in history:

        if message["role"] == "user":

            history_text += (
                f"User: "
                f"{message['content']}\n"
            )

        else:

            history_text += (
                f"Assistant: "
                f"{message['content']}\n"
            )

    question_embedding = (
        embeddings.embed_query(
            question
        )
    )

    chunks = retrieve_chunks(
        company_id,
        question_embedding
    )

    context = "\n\n".join(
        chunk["chunkText"]
        for chunk in chunks
    )

    prompt = f"""
You are a company knowledge base assistant.

Use the provided context to answer.

Use markdown formatting.

Rules:
- Use headings where useful
- Use bullet points
- Use numbered lists
- Use tables when appropriate
- Use code blocks when showing examples
- Keep answers professional

Conversation History:
{history_text}

Context:
{context}

Current Question:
{question}

If the answer is not found
in the context, say:

"I could not find that information
in the uploaded documents."
"""

    response = gemini_model.generate_content(
        prompt
    )

    return jsonify({
        "answer":
            response.text
    })

@app.route(
    "/delete-document",
    methods=["POST"]
)
def delete_document():

    try:

        data = request.get_json()

        document_id = data["documentId"]

        result = (
            document_chunks
            .delete_many({
                "documentId":
                    document_id
            })
        )

        return jsonify({
            "success": True,
            "deletedChunks":
                result.deleted_count
        })

    except Exception as e:

        return jsonify({
            "success": False,
            "error": str(e)
        }), 500

if __name__ == "__main__":
    app.run(
        host="0.0.0.0",
        port=5001,
        debug=True
    )