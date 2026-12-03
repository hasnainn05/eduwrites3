"use client";

import { useEffect, useState } from "react";
import { Send, Trash2, AlertCircle, CheckCircle2, Inbox, Mail } from "lucide-react";
import { useRouter } from "next/navigation";
import { DEMO_BYPASS_AUTH } from "@/lib/demoAuth";
import { formatDate } from "@/lib/utils";
import { Badge, EmptyState, SearchInput, adminInput, btnPrimary } from "@/components/admin/ui";

type TRequest = {
  _id: string;
  name: string;
  email: string;
  subject: string;
  message: string;
  isRead: boolean;
  isReplied: boolean;
  createdAt: string;
};

export default function AdminQuoteRequests() {
  const [requests, setRequests] = useState<TRequest[]>([]);
  const [selectedRequest, setSelectedRequest] = useState<string | null>(null);
  const [searchTerm, setSearchTerm] = useState("");
  const [replyText, setReplyText] = useState("");
  const router = useRouter();

  const filteredRequests = requests.filter(
    (req) =>
      req.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      req.subject.toLowerCase().includes(searchTerm.toLowerCase()) ||
      req.message.toLowerCase().includes(searchTerm.toLowerCase()),
  );

  const currentRequest = requests.find((r) => r._id === selectedRequest);

  useEffect(() => {
    const fetchRequests = async () => {
      try {
        const res = await fetch("/api/admin/contacts", { credentials: "include" });
        if (res.status === 401 || res.status === 403) {
          if (DEMO_BYPASS_AUTH) return;
          router.replace("/login");
          return;
        }
        const data = await res.json();
        if (Array.isArray(data)) setRequests(data);
      } catch (error) {
        console.error("Failed to fetch requests", error);
      }
    };
    fetchRequests();
  }, [router]);

  const handleSendReply = async () => {
    if (!replyText.trim() || !currentRequest) return;
    const res = await fetch(`/api/admin/contacts/${currentRequest._id}/reply`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      credentials: "include",
      body: JSON.stringify({ message: replyText }),
    });
    if (!res.ok) {
      alert("Failed to send reply");
      return;
    }
    setRequests((prev) =>
      prev.map((r) => (r._id === currentRequest._id ? { ...r, isReplied: true, isRead: true } : r)),
    );
    setReplyText("");
  };

  const handleDeleteRequest = async (id: string) => {
    if (!confirm("Delete this message?")) return;
    try {
      const res = await fetch(`/api/admin/contacts/${id}`, {
        method: "DELETE",
        credentials: "include",
      });
      if (!res.ok) throw new Error("Failed to delete");
      setRequests((prev) => prev.filter((r) => r._id !== id));
      if (selectedRequest === id) setSelectedRequest(null);
    } catch (error) {
      console.error("Delete failed:", error);
      alert("Failed to delete message");
    }
  };

  const handleOnSelectRequest = async (req: TRequest) => {
    setSelectedRequest(req._id);
    if (!req.isRead) {
      await fetch(`/api/admin/contacts/${req._id}/read`, {
        method: "PATCH",
        credentials: "include",
      });
      setRequests((prev) => prev.map((r) => (r._id === req._id ? { ...r, isRead: true } : r)));
    }
  };

  const pendingCount = requests.filter((r) => !r.isReplied).length;

  return (
    <div className="flex h-full flex-col">
      <div className="border-b border-border bg-white px-4 py-4 sm:px-6">
        <h1 className="font-serif text-2xl font-medium text-ink sm:text-3xl">Messages</h1>
        <p className="mt-1 text-sm text-muted-foreground">
          Enquiries from your contact form.{" "}
          {pendingCount > 0 && <span className="font-semibold text-ink">{pendingCount} awaiting a reply.</span>}
        </p>
      </div>

      <div className="flex flex-1 flex-col overflow-hidden lg:flex-row">
        {/* List */}
        <div className="flex max-h-72 w-full flex-col border-b border-border bg-slate-50 lg:max-h-none lg:w-80 lg:border-b-0 lg:border-r">
          <div className="border-b border-border p-3">
            <SearchInput value={searchTerm} onChange={setSearchTerm} placeholder="Search messages…" />
          </div>
          <div className="flex-1 space-y-1.5 overflow-y-auto p-2">
            {filteredRequests.length === 0 ? (
              <p className="px-3 py-8 text-center text-sm text-muted-foreground">No messages found.</p>
            ) : (
              filteredRequests.map((req) => {
                const active = selectedRequest === req._id;
                return (
                  <button
                    key={req._id}
                    onClick={() => handleOnSelectRequest(req)}
                    className={`w-full rounded-lg border p-3 text-left transition-colors ${
                      active
                        ? "border-ink bg-white shadow-sm"
                        : "border-transparent bg-white hover:border-border"
                    }`}
                  >
                    <div className="flex items-start justify-between gap-2">
                      <h3 className="flex items-center gap-2 truncate text-sm font-semibold text-ink">
                        {!req.isRead && <span className="h-2 w-2 shrink-0 rounded-full bg-gold" aria-label="Unread" />}
                        {req.name}
                      </h3>
                      {req.isReplied && <CheckCircle2 size={15} className="shrink-0 text-emerald-500" />}
                    </div>
                    <p className="mt-0.5 truncate text-xs text-muted-foreground">{req.subject}</p>
                    <div className="mt-1.5 flex items-center justify-between">
                      <span className="text-[11px] text-muted-foreground">{formatDate(req.createdAt)}</span>
                      {!req.isReplied && (
                        <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-amber-600">
                          <AlertCircle size={11} /> Pending
                        </span>
                      )}
                    </div>
                  </button>
                );
              })
            )}
          </div>
        </div>

        {/* Detail */}
        {currentRequest ? (
          <div className="flex min-w-0 flex-1 flex-col overflow-hidden bg-white">
            <div className="flex items-start justify-between gap-3 border-b border-border p-5 sm:p-6">
              <div className="min-w-0">
                <h2 className="font-serif text-xl font-medium text-ink">{currentRequest.name}</h2>
                <a
                  href={`mailto:${currentRequest.email}`}
                  className="mt-1 inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-ink"
                >
                  <Mail size={14} /> {currentRequest.email}
                </a>
              </div>
              <div className="flex shrink-0 items-center gap-2">
                {currentRequest.isReplied ? (
                  <Badge tone="completed">Replied</Badge>
                ) : (
                  <Badge tone="pending">Pending</Badge>
                )}
                <button
                  onClick={() => handleDeleteRequest(currentRequest._id)}
                  className="rounded-md p-2 text-red-500 transition-colors hover:bg-red-50"
                  aria-label="Delete message"
                >
                  <Trash2 size={18} />
                </button>
              </div>
            </div>

            <div className="flex-1 overflow-y-auto p-5 sm:p-6">
              <p className="text-xs font-bold uppercase tracking-wide text-muted-foreground">Subject</p>
              <p className="mt-1 font-medium text-ink">{currentRequest.subject}</p>
              <div className="mt-5 rounded-lg border border-border bg-secondary/50 p-5">
                <p className="whitespace-pre-wrap leading-relaxed text-foreground">{currentRequest.message}</p>
              </div>
              <p className="mt-3 text-xs text-muted-foreground">Received {formatDate(currentRequest.createdAt)}</p>
            </div>

            {currentRequest.isReplied ? (
              <div className="flex items-center gap-2 border-t border-border bg-emerald-50 px-6 py-4 text-sm font-medium text-emerald-700">
                <CheckCircle2 size={18} /> You have replied to this enquiry.
              </div>
            ) : (
              <div className="space-y-3 border-t border-border p-5 sm:p-6">
                <label className="block text-sm font-medium text-ink">Reply by email</label>
                <textarea
                  value={replyText}
                  onChange={(e) => setReplyText(e.target.value)}
                  placeholder="Write your reply with pricing and next steps…"
                  rows={4}
                  className={`${adminInput} resize-y`}
                />
                <button onClick={handleSendReply} className={btnPrimary}>
                  <Send size={16} /> Send reply
                </button>
              </div>
            )}
          </div>
        ) : (
          <div className="flex flex-1 items-center justify-center bg-white">
            <EmptyState
              icon={Inbox}
              title="No message selected"
              description="Choose a message from the list to read it and reply."
            />
          </div>
        )}
      </div>
    </div>
  );
}
