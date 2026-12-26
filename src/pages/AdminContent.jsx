import { useState } from "react";
import { Inbox, MailCheck, RotateCcw, Save, Trash2 } from "lucide-react";
import Button from "../components/ui/Button.jsx";
import Notice from "../components/ui/Notice.jsx";
import Panel from "../components/ui/Panel.jsx";
import StatusBadge from "../components/ui/StatusBadge.jsx";
import { Alert, Input, Textarea } from "../components/ui/Field.jsx";
import { seedSiteContent } from "../data/operations.js";
import { formatDate } from "../lib/format.js";
import { RouteLink } from "../router/Router.jsx";
import { useDemoStore } from "../state/DemoStore.jsx";

const AdminContent = () => {
  const {
    siteContent,
    updateSiteContent,
    resetSiteContent,
    contactMessages,
    unreadMessages,
    markMessageRead,
    deleteMessage
  } = useDemoStore();
  const [form, setForm] = useState(siteContent);
  const [feedback, setFeedback] = useState(null);

  const update = (key) => (event) => {
    setForm((prev) => ({ ...prev, [key]: event.target.value }));
    setFeedback(null);
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    updateSiteContent(form);
    setFeedback({
      type: "success",
      message:
        "Website content updated. Changes are live on the homepage hero, announcement bar, footer, and contact page for this demo session."
    });
  };

  const handleReset = () => {
    resetSiteContent();
    setForm(seedSiteContent);
    setFeedback({
      type: "success",
      message: "Website content restored to the original demo copy."
    });
  };

  return (
    <div className="space-y-8">
      <Notice title="Website content management (demo)">
        Edits update mock content held in this browser tab. Save applies changes across the public
        site immediately; refreshing the page restores the original demo copy.
      </Notice>

      <div className="grid gap-6 xl:grid-cols-[1.15fr_0.85fr] xl:items-start">
        <Panel
          title="Homepage & site content"
          description="Announcement bar, hero section, and contact details"
        >
          <form onSubmit={handleSubmit} className="space-y-4" noValidate>
            <Textarea
              id="content-announcement"
              label="Announcement bar"
              rows={2}
              value={form.announcement}
              onChange={update("announcement")}
              hint="Shown above the navigation. Clear this field to hide the bar."
            />
            <div className="grid gap-4 sm:grid-cols-2">
              <Input
                id="content-eyebrow"
                label="Hero eyebrow"
                value={form.heroEyebrow}
                onChange={update("heroEyebrow")}
                placeholder="Product-first direct selling"
              />
              <Input
                id="content-hero-title"
                label="Hero title"
                value={form.heroTitle}
                onChange={update("heroTitle")}
                placeholder="Share botanical wellness people love."
              />
              <Input
                id="content-hero-highlight"
                label="Hero highlighted phrase"
                className="sm:col-span-2"
                value={form.heroHighlight}
                onChange={update("heroHighlight")}
                placeholder="Grow income from real product sales."
              />
              <Textarea
                id="content-hero-description"
                label="Hero description"
                rows={4}
                className="sm:col-span-2"
                value={form.heroDescription}
                onChange={update("heroDescription")}
              />
              <Input
                id="content-email"
                label="Support email"
                type="email"
                value={form.supportEmail}
                onChange={update("supportEmail")}
                required
              />
              <Input
                id="content-phone"
                label="Support phone"
                value={form.supportPhone}
                onChange={update("supportPhone")}
                required
              />
              <Input
                id="content-address"
                label="Address"
                className="sm:col-span-2"
                value={form.address}
                onChange={update("address")}
                required
              />
              <Input
                id="content-hours"
                label="Office hours"
                className="sm:col-span-2"
                value={form.hours}
                onChange={update("hours")}
              />
              <Textarea
                id="content-footer-blurb"
                label="Footer description"
                rows={3}
                className="sm:col-span-2"
                value={form.footerBlurb}
                onChange={update("footerBlurb")}
              />
            </div>

            {feedback ? (
              <Alert tone={feedback.type === "error" ? "error" : "success"}>
                {feedback.message}
              </Alert>
            ) : null}

            <div className="flex flex-wrap items-center gap-3">
              <Button type="submit">
                <Save className="h-4 w-4" /> Save content
              </Button>
              <Button type="button" variant="secondary" onClick={handleReset}>
                <RotateCcw className="h-4 w-4" /> Restore demo copy
              </Button>
              <RouteLink to="/" className="text-sm font-semibold text-brand-600">
                Preview homepage
              </RouteLink>
            </div>
          </form>
        </Panel>

        <Panel
          title="Contact inbox"
          description={`${unreadMessages} unread of ${contactMessages.length} messages`}
          action={
            <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-base-500">
              <Inbox className="h-4 w-4 text-brand-500" /> Demo inbox
            </span>
          }
        >
          {contactMessages.length ? (
            <div className="space-y-4">
              {contactMessages.map((message) => (
                <article
                  key={message.id}
                  className={`rounded-2xl border p-4 shadow-soft ${
                    message.read
                      ? "border-base-200 bg-white"
                      : "border-brand-200 bg-brand-50/40"
                  }`}
                >
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div className="min-w-0">
                      <p className="text-sm font-semibold text-base-900">{message.name}</p>
                      <p className="text-xs text-base-500">
                        {message.email} · {formatDate(message.date)}
                      </p>
                    </div>
                    <div className="flex items-center gap-2">
                      <StatusBadge>{message.read ? "Read" : "New"}</StatusBadge>
                    </div>
                  </div>
                  <div className="mt-2 flex flex-wrap items-center gap-2">
                    <span className="rounded-full bg-base-100 px-2.5 py-0.5 text-[11px] font-semibold text-base-600">
                      {message.subject}
                    </span>
                    <span className="text-[11px] text-base-400">{message.id}</span>
                  </div>
                  <p className="mt-3 text-sm leading-relaxed text-base-600">{message.message}</p>
                  <div className="mt-4 flex flex-wrap gap-2">
                    <Button
                      size="sm"
                      variant="secondary"
                      onClick={() => markMessageRead(message.id, !message.read)}
                      aria-label={`Mark message ${message.id} from ${message.name} as ${message.read ? "unread" : "read"}`}
                    >
                      <MailCheck className="h-3.5 w-3.5" />
                      {message.read ? "Mark unread" : "Mark as read"}
                    </Button>
                    <Button
                      size="sm"
                      variant="secondary"
                      onClick={() => deleteMessage(message.id)}
                      aria-label={`Delete message ${message.id} from ${message.name}`}
                    >
                      <Trash2 className="h-3.5 w-3.5" /> Delete
                    </Button>
                  </div>
                </article>
              ))}
            </div>
          ) : (
            <p className="rounded-2xl border border-dashed border-base-300 bg-base-50 p-8 text-center text-sm text-base-500">
              No contact messages yet. Messages sent through the public Contact Us page appear
              here immediately.
            </p>
          )}
          <p className="mt-4 text-xs leading-relaxed text-base-500">
            Messages are mock data stored only in this browser tab. No email is sent or received.
          </p>
        </Panel>
      </div>
    </div>
  );
};

export default AdminContent;
