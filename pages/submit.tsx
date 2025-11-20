import { useState } from "react";
import Link from "next/link";
import { api } from "../utils/api";

export default function SubmitInquiry() {
    const [message, setMessage] = useState("");
    const [loading, setLoading] = useState(false);
    const [result, setResult] = useState<any>(null);
    const [error, setError] = useState("");

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);
        setError("");
        setResult(null);

        try {
            const data = await api.createInquiry(message);
            setResult(data);
        } catch (err) {
            setError("Failed to submit inquiry. Please try again.");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
            <div className="max-w-3xl mx-auto">
                <div className="mb-8">
                    <Link
                        href="/"
                        className="text-indigo-600 hover:text-indigo-900 font-medium"
                    >
                        &larr; Back to Home
                    </Link>
                </div>

                <div className="bg-white shadow sm:rounded-lg overflow-hidden">
                    <div className="px-4 py-5 sm:px-6">
                        <h3 className="text-lg leading-6 font-medium text-gray-900">
                            Submit New Inquiry
                        </h3>
                        <p className="mt-1 max-w-2xl text-sm text-gray-500">
                            Describe your issue and we'll process it immediately.
                        </p>
                    </div>
                    <div className="px-4 py-5 sm:p-6">
                        <form onSubmit={handleSubmit}>
                            <div>
                                <label
                                    htmlFor="message"
                                    className="block text-sm font-medium text-gray-700"
                                >
                                    Your Message
                                </label>
                                <div className="mt-1">
                                    <textarea
                                        id="message"
                                        name="message"
                                        rows={4}
                                        className="shadow-sm focus:ring-indigo-500 focus:border-indigo-500 block w-full sm:text-sm border-gray-300 rounded-md p-2 border"
                                        placeholder="I need help with..."
                                        value={message}
                                        onChange={(e) => setMessage(e.target.value)}
                                        required
                                    />
                                </div>
                            </div>
                            <div className="mt-5">
                                <button
                                    type="submit"
                                    disabled={loading}
                                    className={`inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md shadow-sm text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 ${loading ? "opacity-50 cursor-not-allowed" : ""
                                        }`}
                                >
                                    {loading ? "Processing..." : "Submit Inquiry"}
                                </button>
                            </div>
                        </form>
                        {error && (
                            <div className="mt-4 text-red-600 text-sm">{error}</div>
                        )}
                    </div>
                </div>

                {result && (
                    <div className="mt-8 bg-white shadow sm:rounded-lg overflow-hidden border-t-4 border-green-500">
                        <div className="px-4 py-5 sm:px-6 bg-green-50">
                            <h3 className="text-lg leading-6 font-medium text-green-900">
                                Inquiry Processed Successfully
                            </h3>
                        </div>
                        <div className="px-4 py-5 sm:p-6 space-y-4">
                            <div>
                                <h4 className="text-sm font-medium text-gray-500">Category</h4>
                                <p className="mt-1 text-sm text-gray-900 font-semibold">
                                    {result.ai_category}
                                </p>
                            </div>
                            <div>
                                <h4 className="text-sm font-medium text-gray-500">Urgency</h4>
                                <p
                                    className={`mt-1 text-sm font-semibold ${result.urgency === "High"
                                            ? "text-red-600"
                                            : result.urgency === "Medium"
                                                ? "text-yellow-600"
                                                : "text-green-600"
                                        }`}
                                >
                                    {result.urgency}
                                </p>
                            </div>
                            <div>
                                <h4 className="text-sm font-medium text-gray-500">
                                    Suggested Reply
                                </h4>
                                <div className="mt-1 text-sm text-gray-900 bg-gray-50 p-4 rounded-md whitespace-pre-wrap">
                                    {result.ai_reply}
                                </div>
                            </div>
                            <div className="mt-4">
                                <Link
                                    href="/dashboard"
                                    className="text-indigo-600 hover:text-indigo-900 font-medium"
                                >
                                    View in Dashboard &rarr;
                                </Link>
                            </div>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
}
