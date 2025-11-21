import { useEffect, useState } from "react";
import Link from "next/link";
import { api, Inquiry } from "../utils/api";
import InquiryRow from "../components/InquiryRow";

export default function Dashboard() {
    const [inquiries, setInquiries] = useState<Inquiry[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        fetchInquiries();
    }, []);

    const fetchInquiries = async () => {
        try {
            const data = await api.getAllInquiries();
            setInquiries(data);
        } catch (err) {
            setError("Failed to load inquiries.");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen bg-gray-100">
            <header className="bg-white shadow">
                <div className="max-w-7xl mx-auto py-6 px-4 sm:px-6 lg:px-8 flex justify-between items-center">
                    <h1 className="text-3xl font-bold text-gray-900">Dashboard</h1>
                    <div className="flex space-x-4">
                        <button
                            onClick={async () => {
                                if (confirm("Are you sure you want to delete ALL inquiries? This cannot be undone.")) {
                                    try {
                                        await api.resetDatabase();
                                        window.location.reload();
                                    } catch (err) {
                                        alert("Failed to reset database");
                                    }
                                }
                            }}
                            className="bg-red-600 text-white px-4 py-2 rounded-md text-sm font-medium hover:bg-red-700"
                        >
                            Reset Database
                        </button>
                        <Link
                            href="/submit"
                            className="bg-indigo-600 text-white px-4 py-2 rounded-md text-sm font-medium hover:bg-indigo-700"
                        >
                            New Inquiry
                        </Link>
                    </div>
                </div>
            </header>
            <main className="max-w-7xl mx-auto py-6 sm:px-6 lg:px-8">
                <div className="flex flex-col">
                    <div className="-my-2 overflow-x-auto sm:-mx-6 lg:-mx-8">
                        <div className="py-2 align-middle inline-block min-w-full sm:px-6 lg:px-8">
                            <div className="shadow overflow-hidden border-b border-gray-200 sm:rounded-lg">
                                {loading ? (
                                    <div className="p-6 text-center text-gray-500">
                                        Loading...
                                    </div>
                                ) : error ? (
                                    <div className="p-6 text-center text-red-500">{error}</div>
                                ) : inquiries.length === 0 ? (
                                    <div className="p-6 text-center text-gray-500">
                                        No inquiries found.
                                    </div>
                                ) : (
                                    <table className="min-w-full divide-y divide-gray-200 bg-white">
                                        <thead className="bg-gray-50">
                                            <tr>
                                                <th
                                                    scope="col"
                                                    className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider"
                                                >
                                                    Date
                                                </th>
                                                <th
                                                    scope="col"
                                                    className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider"
                                                >
                                                    Message
                                                </th>
                                                <th
                                                    scope="col"
                                                    className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider"
                                                >
                                                    Category
                                                </th>
                                                <th
                                                    scope="col"
                                                    className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider"
                                                >
                                                    Urgency
                                                </th>
                                                <th scope="col" className="relative px-6 py-3">
                                                    <span className="sr-only">View</span>
                                                </th>
                                            </tr>
                                        </thead>
                                        <tbody className="bg-white divide-y divide-gray-200">
                                            {inquiries.map((inquiry) => (
                                                <InquiryRow key={inquiry.id} inquiry={inquiry} />
                                            ))}
                                        </tbody>
                                    </table>
                                )}
                            </div>
                        </div>
                    </div>
                </div>
            </main>
        </div>
    );
}
