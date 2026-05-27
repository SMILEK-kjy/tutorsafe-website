interface ImagePlaceholderProps {
  filename: string;
  suggestedSize?: string;
  purpose?: string;
  className?: string;
}

type PlaceholderKind = "desk" | "discussion" | "price" | "experience" | "teacher" | "pack" | "partnership" | "profile";

const placeholderMeta: Record<string, { purpose: string; kind: PlaceholderKind }> = {
  "home-entry-student-tutor.jpg": { purpose: "大学生入口场景", kind: "teacher" },
  "home-entry-student.jpg": { purpose: "大学生接单参考入口", kind: "teacher" },
  "home-entry-independent-teacher.jpg": { purpose: "独立教师展示入口", kind: "teacher" },
  "home-entry-parent.jpg": { purpose: "家长整理需求场景", kind: "desk" },
  "home-entry-price.jpg": { purpose: "城市价格行情参考", kind: "price" },
  "home-preview-price.jpg": { purpose: "价格参考预览", kind: "price" },
  "home-preview-community.jpg": { purpose: "互助社区预览", kind: "discussion" },
  "home-preview-experience.jpg": { purpose: "经验库预览", kind: "experience" },
  "home-business-cooperation.jpg": { purpose: "平台服务与合作展示", kind: "partnership" },
  "community-hero-discussion.jpg": { purpose: "社区讨论场景", kind: "discussion" },
  "community-post-discussion.jpg": { purpose: "帖子讨论信息场景", kind: "discussion" },
  "price-hero-campus.jpg": { purpose: "高校周边价格参考", kind: "price" },
  "price-notebook-calculator.jpg": { purpose: "价格笔记与计算器", kind: "price" },
  "price-report-scene.jpg": { purpose: "城市行情报告场景", kind: "price" },
  "experience-library-hero.jpg": { purpose: "经验库整理场景", kind: "experience" },
  "experience-article-1.jpg": { purpose: "试课沟通经验内容", kind: "experience" },
  "experience-article-2.jpg": { purpose: "家长需求模板文章", kind: "desk" },
  "experience-article-3.jpg": { purpose: "报价沟通经验内容", kind: "price" },
  "experience-detail-cover.jpg": { purpose: "经验内容详情封面", kind: "experience" },
  "create-post-hero.jpg": { purpose: "发布求助前整理信息", kind: "desk" },
  "about-tutorsafe.jpg": { purpose: "TutorSafe 品牌介绍", kind: "desk" },
  "independent-teacher-hero.jpg": { purpose: "独立教师展示场景", kind: "teacher" },
  "teaching-pack-hero.jpg": { purpose: "高级教学包内容场景", kind: "pack" },
  "partnership-hero.jpg": { purpose: "品牌与商务合作场景", kind: "partnership" },
  "profile-records.jpg": { purpose: "个人发布与收藏记录", kind: "profile" },
  "search-notes.jpg": { purpose: "搜索资料与笔记", kind: "desk" },
  "messages-hero.jpg": { purpose: "站内沟通与信息确认", kind: "discussion" },
  "messages-dialogue.jpg": { purpose: "站内沟通与信息确认", kind: "discussion" },
  "post-detail-notes.jpg": { purpose: "帖子详情信息记录", kind: "discussion" },
  "login-study-corner.jpg": { purpose: "登录后查看个人记录", kind: "profile" },
  "register-notes.jpg": { purpose: "注册前整理用户信息", kind: "desk" },
  "price-calculator-table.jpg": { purpose: "价格计算与表格参考", kind: "price" }
};

const fallbackKind = (filename: string): PlaceholderKind => {
  const value = filename.toLowerCase();
  if (value.includes("community") || value.includes("discussion")) return "discussion";
  if (value.includes("price") || value.includes("calculator") || value.includes("campus")) return "price";
  if (value.includes("experience") || value.includes("trial") || value.includes("feedback")) return "experience";
  if (value.includes("teacher") || value.includes("tutor")) return "teacher";
  if (value.includes("pack")) return "pack";
  if (value.includes("partner") || value.includes("cooperation") || value.includes("business")) return "partnership";
  if (value.includes("profile")) return "profile";
  return "desk";
};

const kindStyle: Record<PlaceholderKind, { accent: string; chip: string; scene: string }> = {
  desk: { accent: "text-goldbrown", chip: "bg-linen text-umber", scene: "bg-[#f8ecdc]" },
  discussion: { accent: "text-moss", chip: "bg-sage text-umber", scene: "bg-[#eef0df]" },
  price: { accent: "text-goldbrown", chip: "bg-[#f2dfc3] text-umber", scene: "bg-[#f5e2c7]" },
  experience: { accent: "text-coffee", chip: "bg-cream text-umber", scene: "bg-[#f1e5d3]" },
  teacher: { accent: "text-[#a9653f]", chip: "bg-[#f4dfcf] text-umber", scene: "bg-[#f7e8d9]" },
  pack: { accent: "text-[#8a6e45]", chip: "bg-[#eee3c7] text-umber", scene: "bg-[#f5edda]" },
  partnership: { accent: "text-[#7a7652]", chip: "bg-[#dde4cf] text-umber", scene: "bg-[#eef1de]" },
  profile: { accent: "text-coffee", chip: "bg-[#eadcc8] text-umber", scene: "bg-[#f3e8d8]" }
};

function PlaceholderIllustration({ kind }: { kind: PlaceholderKind }) {
  if (kind === "discussion") {
    return (
      <svg className="h-full w-full" viewBox="0 0 360 220" fill="none" aria-hidden="true">
        <path d="M58 62h128c13.3 0 24 10.7 24 24v34c0 13.3-10.7 24-24 24h-55l-43 31v-31H58c-13.3 0-24-10.7-24-24V86c0-13.3 10.7-24 24-24z" stroke="currentColor" strokeWidth="5" />
        <path d="M178 40h100c13.3 0 24 10.7 24 24v30c0 13.3-10.7 24-24 24h-24v26l-35-26h-41" stroke="currentColor" strokeWidth="5" />
        <path d="M72 92h92M72 118h58M197 70h66M197 94h42" stroke="currentColor" strokeWidth="5" strokeLinecap="round" />
      </svg>
    );
  }

  if (kind === "price") {
    return (
      <svg className="h-full w-full" viewBox="0 0 360 220" fill="none" aria-hidden="true">
        <rect x="58" y="38" width="154" height="146" rx="18" stroke="currentColor" strokeWidth="5" />
        <path d="M84 78h94M84 112h42M144 112h34M84 146h94" stroke="currentColor" strokeWidth="5" strokeLinecap="round" />
        <rect x="232" y="70" width="72" height="90" rx="16" stroke="currentColor" strokeWidth="5" />
        <path d="M250 98h36M250 122h6M268 122h6M286 122h6M250 144h42" stroke="currentColor" strokeWidth="5" strokeLinecap="round" />
      </svg>
    );
  }

  if (kind === "teacher") {
    return (
      <svg className="h-full w-full" viewBox="0 0 360 220" fill="none" aria-hidden="true">
        <circle cx="112" cy="82" r="34" stroke="currentColor" strokeWidth="5" />
        <path d="M52 168c12-32 32-48 60-48s48 16 60 48" stroke="currentColor" strokeWidth="5" strokeLinecap="round" />
        <path d="M205 54c26-8 47-5 63 10 16-15 37-18 63-10v112c-26-8-47-5-63 10-16-15-37-18-63-10V54z" stroke="currentColor" strokeWidth="5" strokeLinejoin="round" />
        <path d="M268 66v102M224 92h24M288 92h24M224 126h24M288 126h24" stroke="currentColor" strokeWidth="4" strokeLinecap="round" />
      </svg>
    );
  }

  if (kind === "partnership") {
    return (
      <svg className="h-full w-full" viewBox="0 0 360 220" fill="none" aria-hidden="true">
        <rect x="52" y="55" width="104" height="118" rx="18" stroke="currentColor" strokeWidth="5" />
        <rect x="204" y="55" width="104" height="118" rx="18" stroke="currentColor" strokeWidth="5" />
        <path d="M156 112h48M183 88l23 24-23 24" stroke="currentColor" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M78 90h52M78 116h36M230 90h52M230 116h36M230 142h52" stroke="currentColor" strokeWidth="5" strokeLinecap="round" />
      </svg>
    );
  }

  if (kind === "pack" || kind === "experience") {
    return (
      <svg className="h-full w-full" viewBox="0 0 360 220" fill="none" aria-hidden="true">
        <path d="M74 56c37-11 66-6 88 16 22-22 51-27 88-16v122c-37-11-66-6-88 16-22-22-51-27-88-16V56z" stroke="currentColor" strokeWidth="5" strokeLinejoin="round" />
        <path d="M162 72v116M98 96h40M98 126h40M187 96h40M187 126h40M187 156h40" stroke="currentColor" strokeWidth="5" strokeLinecap="round" />
        <path d="M262 58l30 18-30 18V58z" stroke="currentColor" strokeWidth="5" strokeLinejoin="round" />
      </svg>
    );
  }

  return (
    <svg className="h-full w-full" viewBox="0 0 360 220" fill="none" aria-hidden="true">
      <rect x="54" y="60" width="178" height="112" rx="18" stroke="currentColor" strokeWidth="5" />
      <path d="M88 96h108M88 124h74M88 150h92" stroke="currentColor" strokeWidth="5" strokeLinecap="round" />
      <path d="M246 84h58M246 112h36M246 140h46" stroke="currentColor" strokeWidth="5" strokeLinecap="round" />
      <path d="M58 180h244" stroke="currentColor" strokeWidth="5" strokeLinecap="round" />
    </svg>
  );
}

export default function ImagePlaceholder({ filename, suggestedSize = "1600 × 1000", purpose, className = "" }: ImagePlaceholderProps) {
  const meta = placeholderMeta[filename] ?? { purpose: purpose ?? "教育信息内容场景", kind: fallbackKind(filename) };
  const style = kindStyle[meta.kind];

  return (
    <div
      className={`relative flex h-full min-h-56 w-full overflow-hidden rounded-[28px] border border-coffee/15 bg-[linear-gradient(135deg,#fbf4e8_0%,#efe1cb_64%,#e8dcc7_100%)] p-6 text-coffee shadow-[inset_0_0_70px_rgba(255,255,255,0.46)] ${className}`}
    >
      <div className="absolute -right-12 -top-12 h-40 w-40 rounded-full bg-white/45" />
      <div className="absolute -bottom-10 left-10 h-28 w-28 rounded-full bg-sage/35" />
      <div className="absolute inset-x-8 top-8 h-px bg-coffee/10" />
      <div className="absolute right-7 top-7 grid gap-2">
        <span className="h-2 w-24 rounded-full bg-white/50" />
        <span className="ml-auto h-2 w-14 rounded-full bg-white/45" />
      </div>
      <div className={`absolute bottom-8 right-7 hidden h-32 w-44 rounded-2xl border border-coffee/10 ${style.scene} p-4 text-coffee/35 sm:block`}>
        <PlaceholderIllustration kind={meta.kind} />
      </div>
      <div className="relative z-10 mt-auto max-w-[72%]">
        <div className={`mb-4 inline-flex rounded-full px-3 py-1 text-xs font-medium ${style.chip}`}>语义化图片占位</div>
        <p className="text-sm font-medium text-umber">图片占位：{filename}</p>
        <p className="mt-1 text-xs text-coffee/75">用途：{purpose ?? meta.purpose}</p>
        <p className="mt-1 text-xs text-coffee/65">建议尺寸：{suggestedSize}</p>
        <svg className={`mt-5 h-12 w-12 ${style.accent}`} viewBox="0 0 48 48" fill="none" aria-hidden="true">
          <rect x="8" y="10" width="32" height="28" rx="5" stroke="currentColor" strokeWidth="2.4" />
          <path d="M14 31l7-7 5 5 4-4 5 6" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
          <circle cx="31" cy="18" r="3" fill="currentColor" />
        </svg>
      </div>
    </div>
  );
}
