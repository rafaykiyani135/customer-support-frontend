import { useRouter } from "next/router";
import { useEffect, useState } from "react";
import Link from "next/link";
import { api, Inquiry } from "../../utils/api";

export default function InquiryDetails() {
    const router = useRouter();
    const { id } = router.query;
    const [inquiry, setInquiry] = useState<Inquiry | null>(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        if (id) {
            fetchInquiry(Number(id));
        }
    }, [id]);

    const fetchInquiry = async (inquiryId: number) => {
        try {
            const data = await api.getInquiry(inquiryId);
            setInquiry(data);
        } catch (err) {
            setError("Failed to load inquiry details.");
        } finally {
            setLoading(false);
        }
    };

    if (loading) {
        return (
            <div className="min-h-screen flex justify-center items-center">
                Loading...
            </div>
        );
    }

    if (error || !inquiry) {
        return (
            <div className="min-h-screen flex justify-center items-center text-red-500">
                {error || "Inquiry not found"}
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-gray-100 py-12 px-4 sm:px-6 lg:px-8">
            <div className="max-w-3xl mx-auto">
                <div className="mb-8 flex justify-between items-center">
                    <Link
                        href="/dashboard"
                        className="text-indigo-600 hover:text-indigo-900 font-medium"
                    >
                        &larr; Back to Dashboard
                    </Link>
                    <span className="text-sm text-gray-500">
                        ID: {inquiry.id} • {new Date(inquiry.created_at).toLocaleString()}
                    </span>
                </div>

                <div className="bg-white shadow overflow-hidden sm:rounded-lg">
                    <div className="px-4 py-5 sm:px-6">
                        <h3 className="text-lg leading-6 font-medium text-gray-900">
                            Inquiry Details
                        </h3>
                    </div>
                    <div className="border-t border-gray-200 px-4 py-5 sm:p-0">
                        <dl className="sm:divide-y sm:divide-gray-200">
                            <div className="py-4 sm:py-5 sm:grid sm:grid-cols-3 sm:gap-4 sm:px-6">
                                <dt className="text-sm font-medium text-gray-500">
                                    User Message
                                </dt>
                                <dd className="mt-1 text-sm text-gray-900 sm:mt-0 sm:col-span-2">
                                    {inquiry.user_message}
                                </dd>
                            </div>
                            <div className="py-4 sm:py-5 sm:grid sm:grid-cols-3 sm:gap-4 sm:px-6">
                                <dt className="text-sm font-medium text-gray-500">Category</dt>
                                <dd className="mt-1 text-sm text-gray-900 sm:mt-0 sm:col-span-2">
                                    <span className="px-2 inline-flex text-xs leading-5 font-semibold rounded-full bg-blue-100 text-blue-800">
                                        {inquiry.ai_category}
                                    </span>
                                </dd>
                            </div>
                            <div className="py-4 sm:py-5 sm:grid sm:grid-cols-3 sm:gap-4 sm:px-6">
                                <dt className="text-sm font-medium text-gray-500">Urgency</dt>
                                <dd className="mt-1 text-sm text-gray-900 sm:mt-0 sm:col-span-2">
                                    <span
                                        className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${inquiry.urgency === "High"
                                                ? "text-red-600 bg-red-100"
                                                : inquiry.urgency === "Medium"
                                                    ? "text-yellow-600 bg-yellow-100"
                                                    : "text-green-600 bg-green-100"
                                            }`}
                                    >
                                        {inquiry.urgency}
                                    </span>
                                </dd>
                            </div>
                            <div className="py-4 sm:py-5 sm:grid sm:grid-cols-3 sm:gap-4 sm:px-6">
                                <dt className="text-sm font-medium text-gray-500">
                                    AI Suggested Reply
                                </dt>
                                <dd className="mt-1 text-sm text-gray-900 sm:mt-0 sm:col-span-2 whitespace-pre-wrap bg-gray-50 p-4 rounded-md">
                                    {inquiry.ai_reply}
                                </dd>
                            </div>
                        </dl>
                    </div>
                </div>
            </div>
        </div>
    );
}
