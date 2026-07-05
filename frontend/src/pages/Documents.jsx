import { useEffect, useState } from "react";

import DashboardLayout from "../layouts/DashboardLayout";

import api from "../services/api";

import toast from "react-hot-toast";

import {
    Upload,
    Trash2,
    FileText,
    Eye
} from "lucide-react";
import { useNavigate } from "react-router-dom";

function Documents() {

    const [documents, setDocuments] =
        useState([]);

    const [loading, setLoading] =
        useState(true);

    const [uploading, setUploading] =
        useState(false);

    const navigate =
        useNavigate();

    const fetchDocuments =
        async () => {

            try {

                const { data } =
                    await api.get(
                        "/documents"
                    );

                setDocuments(data);

            } catch {

                toast.error(
                    "Failed to load documents"
                );

            } finally {

                setLoading(false);

            }

        };

    useEffect(() => {

        fetchDocuments();

        const interval =
            setInterval(
                fetchDocuments,
                5000
            );

        return () =>
            clearInterval(
                interval
            );

    }, []);

    const handleUpload =
        async (e) => {

            const file =
                e.target.files[0];

            if (!file) return;

            try {

                setUploading(true);

                const formData =
                    new FormData();

                formData.append(
                    "file",
                    file
                );

                await api.post(
                    "/documents/upload",
                    formData
                );

                toast.success(
                    "Document uploaded"
                );

                fetchDocuments();

            } catch {

                toast.error(
                    "Upload failed"
                );

            } finally {

                setUploading(false);

            }

        };

    const handleDelete =
        async (id) => {

            const confirmed =
                window.confirm(
                    "Delete document?"
                );

            if (!confirmed) return;

            try {

                await api.delete(
                    `/documents/${id}`
                );

                toast.success(
                    "Document deleted"
                );

                setDocuments(
                    documents.filter(
                        (doc) =>
                            doc._id !== id
                    )
                );

            } catch {

                toast.error(
                    "Delete failed"
                );

            }

        };

    const getStatusColor =
        (status) => {

            switch (status) {

                case "COMPLETED":
                    return "bg-green-500/20 text-green-400";

                case "PROCESSING":
                    return "bg-yellow-500/20 text-yellow-400";

                case "FAILED":
                    return "bg-red-500/20 text-red-400";

                default:
                    return "bg-slate-500/20 text-slate-400";
            }

        };

    return (

        <DashboardLayout>

            <div
                className="
  flex
  flex-col
  md:flex-row
  md:justify-between
  md:items-center
  gap-4
  mb-6
"
            >

                <div>

                    <h1
                        className="
            text-2xl md:text-3xl
            font-bold
          "
                    >
                        Documents
                    </h1>

                    <p
                        className="
            text-slate-400
            mt-1
          "
                    >
                        Manage company knowledge
                    </p>

                </div>

                <label
                    className="
          cursor-pointer
          px-5
          py-3
          rounded-xl
          bg-indigo-600
          hover:bg-indigo-500
          flex
          items-center
          gap-2
        "
                >

                    <Upload size={18} />

                    {
                        uploading
                            ? "Uploading..."
                            : "Upload PDF"
                    }

                    <input
                        type="file"
                        accept=".pdf"
                        hidden
                        onChange={
                            handleUpload
                        }
                    />

                </label>

            </div>

            <div
                className="
        bg-slate-900
        rounded-3xl
        border
        border-slate-800
        overflow-hidden
      "
            >

                {
                    loading ? (

                        <div className="p-8">
                            Loading...
                        </div>

                    ) : documents.length === 0 ? (

                        <div
                            className="
              p-12
              text-center
            "
                        >

                            <FileText
                                size={48}
                                className="
                mx-auto
                mb-4
                text-slate-600
              "
                            />

                            <p
                                className="
                text-slate-400
              "
                            >
                                No documents uploaded
                            </p>

                        </div>

                    ) : (

                        <>
                            {/* Desktop Table */}

                            <div className="hidden md:block overflow-x-auto">

                                <table className="w-full">

                                    <thead>

                                        <tr
                                            className="
          border-b
          border-slate-800
        "
                                        >

                                            <th className="p-5 text-left">
                                                File
                                            </th>

                                            <th className="p-5 text-left">
                                                Status
                                            </th>

                                            <th className="p-5 text-left">
                                                Actions
                                            </th>

                                        </tr>

                                    </thead>

                                    <tbody>

                                        {documents.map((doc) => (

                                            <tr
                                                key={doc._id}
                                                className="
            border-b
            border-slate-800
          "
                                            >

                                                <td className="p-5">
                                                    {doc.fileName}
                                                </td>

                                                <td className="p-5">

                                                    <span
                                                        className={`
                  px-3
                  py-1
                  rounded-full
                  text-sm
                  ${getStatusColor(
                                                            doc.status
                                                        )}
                `}
                                                    >
                                                        {doc.status}
                                                    </span>

                                                </td>

                                                <td className="p-5">

                                                    <div className="flex gap-2">

                                                        <button
                                                            onClick={() =>
                                                                navigate(
                                                                    `/documents/${doc._id}`
                                                                )
                                                            }
                                                            className="
                  p-2
                  rounded-lg
                  hover:bg-slate-700
                "
                                                        >
                                                            <Eye size={18} />
                                                        </button>

                                                        <button
                                                            onClick={() =>
                                                                handleDelete(
                                                                    doc._id
                                                                )
                                                            }
                                                            className="
                  p-2
                  rounded-lg
                  hover:bg-red-500/20
                "
                                                        >
                                                            <Trash2 size={18} />
                                                        </button>

                                                    </div>

                                                </td>

                                            </tr>

                                        ))}

                                    </tbody>

                                </table>

                            </div>

                            {/* Mobile Cards */}

                            <div
                                className="
    md:hidden
    p-4
    space-y-4
  "
                            >

                                {documents.map((doc) => (

                                    <div
                                        key={doc._id}
                                        className="
        bg-slate-800
        border
        border-slate-700
        rounded-2xl
        p-4
      "
                                    >

                                        <div
                                            className="
          flex
          items-start
          justify-between
          gap-3
          mb-3
        "
                                        >

                                            <div className="min-w-0">

                                                <p
                                                    className="
              font-medium
              wrap-break-words
            "
                                                >
                                                    {doc.fileName}
                                                </p>

                                            </div>

                                            <span
                                                className={`
              px-3
              py-1
              rounded-full
              text-xs
              whitespace-nowrap
              ${getStatusColor(
                                                    doc.status
                                                )}
            `}
                                            >
                                                {doc.status}
                                            </span>

                                        </div>

                                        <div
                                            className="
          flex
          justify-end
          gap-2
        "
                                        >

                                            <button
                                                onClick={() =>
                                                    navigate(
                                                        `/documents/${doc._id}`
                                                    )
                                                }
                                                className="
            p-2
            rounded-lg
            bg-slate-700
          "
                                            >
                                                <Eye size={18} />
                                            </button>

                                            <button
                                                onClick={() =>
                                                    handleDelete(
                                                        doc._id
                                                    )
                                                }
                                                className="
            p-2
            rounded-lg
            bg-red-500/20
            text-red-400
          "
                                            >
                                                <Trash2 size={18} />
                                            </button>

                                        </div>

                                    </div>

                                ))}

                            </div>
                        </>

                    )
                }

            </div>

        </DashboardLayout>

    );
}

export default Documents;