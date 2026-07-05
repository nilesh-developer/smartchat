import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";

import DashboardLayout from "../layouts/DashboardLayout";
import api from "../services/api";

import toast from "react-hot-toast";

function DocumentDetails() {

    const { id } = useParams();

    const [document, setDocument] =
        useState(null);

    const [loading, setLoading] =
        useState(true);

    useEffect(() => {

        const fetchDocument =
            async () => {

                try {

                    const { data } =
                        await api.get(
                            `/documents/${id}`
                        );

                    setDocument(data);

                } catch {

                    toast.error(
                        "Failed to load document"
                    );

                } finally {

                    setLoading(false);

                }

            };

        fetchDocument();

    }, [id]);

    if (loading) {

        return (
            <DashboardLayout>
                Loading...
            </DashboardLayout>
        );
    }

    if (!document) {

        return (
            <DashboardLayout>
                Document not found
            </DashboardLayout>
        );
    }

    return (

        <DashboardLayout>

            <h1
                className="
        text-3xl
        font-bold
        mb-8
      "
            >
                {document.fileName}
            </h1>

            <div
                className="
        bg-slate-900
        border
        border-slate-800
        rounded-3xl
        p-8
      "
            >

                <div className="mb-6">

                    <p className="text-slate-400">
                        Status
                    </p>

                    <p className="mt-2">
                        {document.status}
                    </p>

                </div>

                <div className="mb-6">

                    <p className="text-slate-400">
                        Upload Date
                    </p>

                    <p className="mt-2">
                        {new Date(
                            document.createdAt
                        ).toLocaleString()}
                    </p>

                </div>

                <div className="mb-6">

                    <p className="text-slate-400">
                        Document ID
                    </p>

                    <p className="mt-2 break-all">
                        {document._id}
                    </p>

                </div>

                <div className="flex gap-4">
                    <a
                        href={`http://localhost:5000/${document.filePath}`}
                        target="_blank"
                        rel="noreferrer"
                        className="
  px-4 py-2
  rounded-xl
  bg-indigo-600
"
                    >
                        Preview PDF
                    </a>

                    <a
                        href={`http://localhost:5000/${document.filePath}`}
                        download
                        className="
  px-4 py-2
  rounded-xl
  bg-slate-700
"
                    >
                        Download PDF
                    </a>
                </div>

            </div>


        </DashboardLayout>

    );
}

export default DocumentDetails;