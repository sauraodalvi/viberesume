export function renderResumeHTML(text: string) {
  const escape = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

  const lines = text.split(/\r?\n/).map((l) => l.trim());
  const nonEmpty = lines.filter(Boolean);
  const name = nonEmpty[0] || "Candidate Name";
  const role = nonEmpty[1] && nonEmpty[1].length < 80 ? nonEmpty[1] : "Professional Summary";

  const markdownToHTML = (md: string) => {
    const mdLines = md.split(/\r?\n/);
    let html = "";
    let inList = false;
    for (const raw of mdLines) {
      const line = raw.trim();
      if (!line) {
        if (inList) {
          html += "</ul>";
          inList = false;
        }
        html += "<br/>";
        continue;
      }
      const h = line.match(/^(#{1,6})\s+(.*)$/);
      if (h) {
        const level = h[1].length;
        const text = escape(h[2]);
        if (inList) {
          html += "</ul>";
          inList = false;
        }
        html += `<h${level} style="font-size:${level === 1 ? 20 : level === 2 ? 16 : 14}px; margin:12px 0 6px; font-weight:600;">${text}</h${level}>`;
        continue;
      }
      if (/^[-*]\s+/.test(line)) {
        const item = escape(line.replace(/^[-*]\s+/, ""));
        if (!inList) {
          html += "<ul style=\"margin:6px 0 10px; padding-left:18px; list-style:disc;\">";
          inList = true;
        }
        html += `<li style="margin-bottom:4px;">${item}</li>`;
        continue;
      }
      html += `<p style="margin:6px 0; line-height:1.55; color:#374151;">${escape(line)}</p>`;
    }
    if (inList) html += "</ul>";
    return html;
  };

  const converted = markdownToHTML(text);

  return `
  <div style="font-family: Inter, system-ui, Arial; color:#111827;">
    <div style="display:flex; justify-content:space-between; align-items:flex-start;">
      <div>
        <div style="font-size:26px; font-weight:600; line-height:1.2;">${escape(name)}</div>
        <div style="font-size:14px; color:#374151;">${escape(role)}</div>
      </div>
      <div style="text-align:right; font-size:13px; color:#374151;">
        <div>email@example.com</div>
        <div>City, Country</div>
        <div>linkedin.com/in/example</div>
      </div>
    </div>

    <div style="margin-top:16px; height:1px; background:#E5E7EB;"></div>

    <div style="margin-top:18px; font-size:13px;">
      ${converted}
    </div>
  </div>
  `;
}