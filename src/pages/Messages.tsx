import { FormEvent, useMemo, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import PageHero from "../components/PageHero";
import { useAuth } from "../context/AuthContext";
import type { MessageThread } from "../types";
import { addThreadMessage, getAllMessageThreads, updateThreadStatus } from "../utils/storage";

const quickTemplates = ["确认年级、教材版本和薄弱章节", "补充试课时长与试课目标", "说明参考预算和可沟通时间", "确认是否适合继续沟通"];
const intentStatuses: MessageThread["status"][] = ["感兴趣", "待进一步沟通", "暂不合适", "已初步确认"];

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
      authorName: user?.nickname ?? "我",
      content: messageText.trim()
    });
    setThreads(next);
    setActiveThreadId(activeThread.id);
    setParams({ thread: activeThread.id });
    setMessageText("");
  };

  const updateStatus = (status: MessageThread["status"]) => {
    if (!activeThread) return;
    const next = updateThreadStatus(activeThread.id, status);
    setThreads(next);
    setActiveThreadId(activeThread.id);
  };

  return (
    <section className="container-page section-gap">
      <PageHero
        eyebrow="Initial Intent"
        title="初步意向沟通"
        description="双方可以基于某条家教需求或某份学生/教师展示资料发起站内沟通，确认基础信息、试课安排、参考预算和是否适合继续沟通。"
        fileName="messages-hero.jpg"
        imageAlt="站内沟通记录与学习资料"
        purpose="站内沟通与信息确认"
        tone="message"
      >
        <div className="panel-message p-5 text-sm leading-7 text-coffee">
          当前沟通仅用于正式合作前的信息确认和初步意向判断，不代表平台撮合成功，也不构成交易、订单或履约承诺。当前为原型展示，会话仅保存在本地设备，不代表真实消息服务。
        </div>
      </PageHero>

      {!user && (
        <div className="mt-8 rounded-[22px] border border-coffee/10 bg-white/75 p-5 text-sm leading-7 text-coffee shadow-soft">
          登录后可保存沟通记录和意向状态，方便之后回到个人中心继续查看。
        </div>
      )}

      <div className="mt-10 grid gap-8 lg:grid-cols-[340px_1fr]">
        <aside className="card-message overflow-hidden">
          <div className="border-b border-coffee/10 p-5">
            <h2 className="font-display text-2xl text-umber">沟通记录</h2>
            <p className="mt-2 text-sm text-coffee/70">用于保存正式合作前的沟通摘要和初步意向。</p>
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
                <Link className="btn-secondary shrink-0" to={activeThread.sourceType === "学生/教师资料" ? "/independent-teachers" : "/community?tab=needs"}>
                  查看关联资料
                </Link>
              </div>
              <div className="mt-5 grid gap-4 rounded-[18px] bg-sage/45 p-5 md:grid-cols-[1fr_auto] md:items-center">
                <div>
                  <p className="mb-3 inline-flex rounded-full bg-umber px-4 py-2 text-sm font-medium text-paper">当前意向：{activeThread.status}</p>
                  <p className="font-medium text-umber">双方基础信息摘要</p>
                  <p className="mt-2 text-sm leading-7 text-coffee">
                    当前会话来自「{activeThread.sourceTitle}」，建议围绕城市、学段、科目、预算、时间、试课安排和可继续沟通条件进行确认。
                  </p>
                </div>
                <div className="flex flex-wrap gap-2">
                  {intentStatuses.map((status) => (
                    <button
                      className={`rounded-full px-3 py-2 text-xs font-medium ${
                        activeThread.status === status ? "bg-umber text-paper" : "bg-white/75 text-umber"
                      }`}
                      key={status}
                      onClick={() => updateStatus(status)}
                      type="button"
                    >
                      {status}
                    </button>
                  ))}
                </div>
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
                  placeholder="例如：想进一步确认孩子基础、可沟通时间、试课内容或参考预算区间。"
                />
              </label>
              <div className="mt-4 flex flex-col justify-between gap-3 md:flex-row md:items-center">
                <p className="text-xs leading-6 text-coffee/70">请只讨论正式合作前的信息确认事项，不在站内发送敏感个人信息。</p>
                <button className="btn-primary shrink-0" type="submit">发送站内消息</button>
              </div>
            </form>
          </article>
        ) : (
          <div className="card-message p-10 text-center">
            <h2 className="title-section">暂时没有沟通记录</h2>
            <p className="mt-4 text-coffee">可以从家教需求详情或学生/教师展示页发起沟通。</p>
          </div>
        )}
      </div>
    </section>
  );
}
