import Link from "next/link";
import { Inquiry } from "../utils/api";

interface InquiryRowProps {
    inquiry: Inquiry;
}

export default function InquiryRow({ inquiry }: InquiryRowProps) {
    const urgencyColor =
        inquiry.urgency === "High"
            ? "text-red-600 bg-red-100"
            : inquiry.urgency === "Medium"
                ? "text-yellow-600 bg-yellow-100"
                : "text-green-600 bg-green-100";

    return (
        <tr className="hover:bg-gray-50">
            <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                {new Date(inquiry.created_at).toLocaleString()}
            </td>
            <td className="px-6 py-4 text-sm text-gray-900 truncate max-w-xs">
                {inquiry.user_message}
            </td>
            <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                <span className="px-2 inline-flex text-xs leading-5 font-semibold rounded-full bg-blue-100 text-blue-800">
                    {inquiry.ai_category}
                </span>
            </td>
            <td className="px-6 py-4 whitespace-nowrap text-sm">
                <span
                    className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${urgencyColor}`}
                >
                    {inquiry.urgency}
                </span>
            </td>
            <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                <Link
                    href={`/dashboard/${inquiry.id}`}
                    className="text-indigo-600 hover:text-indigo-900"
                >
                    View Details
                </Link>
            </td>
        </tr>
    );
}
