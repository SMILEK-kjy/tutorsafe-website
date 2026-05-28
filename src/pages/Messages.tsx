import { FormEvent, useMemo, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import PageHero from "../components/PageHero";
import { useAuth } from "../context/AuthContext";
import { addThreadMessage, getAllMessageThreads } from "../utils/storage";

const quickTemplates = ["确认年级和教材版本", "补充试课安排说明", "说明价格参考范围"];

export default function Messages() {
  const { user } = useAuth();
  const [params, setParams] = useSearchParams();
  const [threads, setThreads] = useState(() => getAllMessageThreads());
  const initialThreadId = params.get("thread") ?? threads[0]?.id ?? "";
  const [activeThreadId, setActiveThreadId] = useState(initialThreadId);
  const [messageText, setMessageText] = useState("");
  const activeThread = useMemo(
    () => threads.find((thread) => thread.id === activeThreadId) ?? threads[0],
    [activeThreadId, threads]
  );

  const handleSelect = (threadId: string) => {
    setActiveThreadId(threadId);
    setParams({ thread: threadId });
  };

  const handleSend = (event: FormEvent) => {
    event.preventDefault();
    if (!activeThread || !messageText.trim()) return;
    const next = addThreadMessage(activeThread.id, {
      sender: "me",
      authorName: user?.nickname ?? "访客用户",
      content: messageText.trim()
    });
    setThreads(next);
    setActiveThreadId(activeThread.id);
    setParams({ thread: activeThread.id });
    setMessageText("");
  };

  return (
    <section className="container-page section-gap">
      <PageHero
        eyebrow="Messages"
        title="站内沟通"
        description="用于在正式交易前确认需求、价格参考、试课安排和信息细节。沟通内容仅作为前期了解，不构成平台撮合或履约承诺。"
        fileName="messages-hero.jpg"
        imageAlt="站内沟通记录与学习资料"
        purpose="站内沟通与信息确认"
        tone="message"
      >
        <div className="panel-message p-5 text-sm leading-7 text-coffee">
          TutorSafe 仅提供信息展示与站内沟通服务，不参与家教交易，不处理课时费、押金、订单或履约。请勿发送证件、住址或私人联系方式等敏感信息。
        </div>
      </PageHero>

      <div className="mt-10 grid gap-8 lg:grid-cols-[340px_1fr]">
        <aside className="card-message overflow-hidden">
          <div className="border-b border-coffee/10 p-5">
            <h2 className="font-display text-2xl text-umber">沟通列表</h2>
            <p className="mt-2 text-sm text-coffee/70">会话与沟通意向保存在本地 localStorage。</p>
          </div>
          <div className="max-h-[680px] overflow-y-auto">
            {threads.map((thread) => (
              <button
                className={`block w-full border-b border-coffee/10 p-5 text-left transition hover:bg-cream/70 ${
                  activeThread?.id === thread.id ? "bg-[#eef0e8]" : "bg-white/40"
                }`}
                key={thread.id}
                onClick={() => handleSelect(thread.id)}
                type="button"
              >
                <div className="flex items-center justify-between gap-3">
                  <p className="font-medium text-umber">{thread.participantName}</p>
                  <span className="tag-message shrink-0">{thread.status}</span>
                </div>
                <p className="mt-2 text-xs text-moss">{thread.participantRole}｜{thread.sourceType}</p>
                <p className="mt-2 line-clamp-2 text-sm leading-6 text-coffee">{thread.sourceTitle}</p>
              </button>
            ))}
          </div>
        </aside>

        {activeThread ? (
          <article className="card-message overflow-hidden">
            <header className="border-b border-coffee/10 bg-white/55 p-6">
              <div className="flex flex-col justify-between gap-4 md:flex-row md:items-start">
                <div>
                  <p className="eyebrow">{activeThread.sourceType}</p>
                  <h2 className="mt-2 font-display text-3xl text-umber">{activeThread.participantName}</h2>
                  <p className="mt-2 text-sm leading-6 text-coffee">{activeThread.sourceTitle}</p>
                </div>
                <Link className="btn-secondary shrink-0" to="/community">返回社区</Link>
              </div>
            </header>

            <div className="grid gap-4 bg-[#eef0e8]/45 p-6">
              {activeThread.messages.map((message) => (
                <div
                  className={`max-w-[82%] rounded-[18px] px-5 py-4 shadow-[0_10px_30px_rgba(79,66,55,0.08)] ${
                    message.sender === "me"
                      ? "ml-auto bg-[#879169] text-paper"
                      : message.sender === "system"
                        ? "mx-auto max-w-full bg-sage/80 text-umber"
                        : "bg-white/85 text-coffee"
                  }`}
                  key={message.id}
                >
                  <p className={`text-xs ${message.sender === "me" ? "text-paper/70" : "text-coffee/60"}`}>
                    {message.authorName}｜{message.createdAt}
                  </p>
                  <p className="mt-2 leading-7">{message.content}</p>
                </div>
              ))}
            </div>

            <form className="border-t border-coffee/10 bg-white/65 p-6" onSubmit={handleSend}>
              <div className="mb-4 flex flex-wrap gap-2">
                {quickTemplates.map((item) => (
                  <button
                    className="rounded-full border border-[#879169]/15 bg-[#eef0e8] px-3 py-1.5 text-xs text-[#879169] transition hover:bg-sage/70"
                    key={item}
                    onClick={() => setMessageText(item)}
                    type="button"
                  >
                    {item}
                  </button>
                ))}
              </div>
              <label className="grid gap-3">
                <span className="label">补充沟通信息</span>
                <textarea
                  className="field min-h-28"
                  value={messageText}
                  onChange={(event) => setMessageText(event.target.value)}
                  placeholder="例如：想进一步确认年级、教材版本、试课时长或价格参考范围。"
                />
              </label>
              <div className="mt-4 flex flex-col justify-between gap-3 md:flex-row md:items-center">
                <p className="text-xs leading-6 text-coffee/70">请只讨论信息确认事项，不在站内发送交易付款、押金或订单安排。</p>
                <button className="btn-primary shrink-0" type="submit">发送站内消息</button>
              </div>
            </form>
          </article>
        ) : (
          <div className="card-message p-10 text-center">
            <h2 className="title-section">暂时没有站内沟通记录</h2>
            <p className="mt-4 text-coffee">可以从帖子详情或独立教师展示页发起了解。</p>
          </div>
        )}
      </div>
    </section>
  );
}
