import Link from "next/link";

export default function Home() {
    return (
        <div className="min-h-screen bg-gray-100 flex flex-col justify-center items-center">
            <div className="bg-white p-8 rounded-lg shadow-lg max-w-md w-full text-center">
                <h1 className="text-4xl font-bold mb-6 text-indigo-600">
                    Customer Inquiry AI
                </h1>
                <p className="text-gray-600 mb-8">
                    Submit your inquiries and let our AI handle the rest. Automatic
                    categorization, urgency detection, and reply drafting.
                </p>
                <div className="space-y-4">
                    <Link
                        href="/submit"
                        className="block w-full bg-indigo-600 text-white py-3 rounded-md font-semibold hover:bg-indigo-700 transition duration-300"
                    >
                        Submit Inquiry
                    </Link>
                    <Link
                        href="/dashboard"
                        className="block w-full bg-white text-indigo-600 border border-indigo-600 py-3 rounded-md font-semibold hover:bg-indigo-50 transition duration-300"
                    >
                        View Dashboard
                    </Link>
                </div>
            </div>
        </div>
    );
}
