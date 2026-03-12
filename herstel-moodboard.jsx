import { useState } from "react";

const palettes = {
  "Warm": {
    light: {
      bg: "#F5F0E8", bgSecondary: "#EDE7DB", bgTertiary: "#E4DCCE",
      text: "#3B3228", textMuted: "#7A6E5E", textFaint: "#A89F91",
      accent: "#B0704F", accentSecondary: "#7B8F6B", accentTertiary: "#6B7FA0",
      border: "#D6CBBA",
      folders: ["#B0704F","#C4915A","#8B9F5A","#6B8F7B","#5A7F9F","#7B6B9F","#9F6B8B","#8F7B5A"],
      headings: ["#8B3E2F","#7B5A2F","#4B6B3F","#3B5F5F","#3F4F7B","#5F3F6B"],
    },
    dark: {
      bg: "#1E2127", bgSecondary: "#252830", bgTertiary: "#2C303A",
      text: "#C8C4BE", textMuted: "#8B8780", textFaint: "#5E5A54",
      accent: "#D4946B", accentSecondary: "#8BAF7B", accentTertiary: "#7B9FBF",
      border: "#383C46",
      folders: ["#D4946B","#D4AD6B","#9BAF6B","#6BAF8B","#6B9FBF","#9B8BBF","#BF7BAB","#AF9B6B"],
      headings: ["#D4946B","#CFAD6B","#7BAF6B","#6BAF9F","#6B8FBF","#9F7BBF"],
    },
    label: "Default — warm cream light / cool slate dark",
    emoji: "🪨"
  },
  "Nord": {
    light: {
      bg: "#ECEFF4", bgSecondary: "#E5E9F0", bgTertiary: "#D8DEE9",
      text: "#2E3440", textMuted: "#4C566A", textFaint: "#7B88A1",
      accent: "#5E81AC", accentSecondary: "#A3BE8C", accentTertiary: "#B48EAD",
      border: "#D1D7E3",
      folders: ["#BF616A","#D08770","#EBCB8B","#A3BE8C","#88C0D0","#5E81AC","#B48EAD","#8FBCBB"],
      headings: ["#BF616A","#D08770","#A3BE8C","#88C0D0","#5E81AC","#B48EAD"],
    },
    dark: {
      bg: "#2E3440", bgSecondary: "#3B4252", bgTertiary: "#434C5E",
      text: "#ECEFF4", textMuted: "#A5ADBD", textFaint: "#6B7389",
      accent: "#88C0D0", accentSecondary: "#A3BE8C", accentTertiary: "#B48EAD",
      border: "#4C566A",
      folders: ["#BF616A","#D08770","#EBCB8B","#A3BE8C","#88C0D0","#5E81AC","#B48EAD","#8FBCBB"],
      headings: ["#BF616A","#D08770","#A3BE8C","#88C0D0","#81A1C1","#B48EAD"],
    },
    label: "Frosted blue-gray — Scandinavian calm",
    emoji: "❄️"
  },
  "Gruvbox": {
    light: {
      bg: "#FBF1C7", bgSecondary: "#F2E5BC", bgTertiary: "#EBDBB2",
      text: "#3C3836", textMuted: "#665C54", textFaint: "#928374",
      accent: "#AF3A03", accentSecondary: "#79740E", accentTertiary: "#076678",
      border: "#D5C4A1",
      folders: ["#CC241D","#D65D0E","#D79921","#98971A","#689D6A","#458588","#B16286","#A89984"],
      headings: ["#9D0006","#AF3A03","#79740E","#427B58","#076678","#8F3F71"],
    },
    dark: {
      bg: "#282828", bgSecondary: "#32302F", bgTertiary: "#3C3836",
      text: "#EBDBB2", textMuted: "#A89984", textFaint: "#665C54",
      accent: "#FE8019", accentSecondary: "#B8BB26", accentTertiary: "#83A598",
      border: "#504945",
      folders: ["#FB4934","#FE8019","#FABD2F","#B8BB26","#8EC07C","#83A598","#D3869B","#BDAE93"],
      headings: ["#FB4934","#FE8019","#B8BB26","#8EC07C","#83A598","#D3869B"],
    },
    label: "Golden & earthy — retro warmth",
    emoji: "🌾"
  },
  "Catppuccin": {
    light: {
      bg: "#EFF1F5", bgSecondary: "#E6E9EF", bgTertiary: "#DCE0E8",
      text: "#4C4F69", textMuted: "#6C6F85", textFaint: "#9CA0B0",
      accent: "#E64553", accentSecondary: "#40A02B", accentTertiary: "#7287FD",
      border: "#CCD0DA",
      folders: ["#E64553","#FE640B","#DF8E1D","#40A02B","#209FB5","#7287FD","#8839EF","#EA76CB"],
      headings: ["#E64553","#DF8E1D","#40A02B","#209FB5","#7287FD","#8839EF"],
    },
    dark: {
      bg: "#1E1E2E", bgSecondary: "#252536", bgTertiary: "#313244",
      text: "#CDD6F4", textMuted: "#A6ADC8", textFaint: "#6C7086",
      accent: "#F38BA8", accentSecondary: "#A6E3A1", accentTertiary: "#89B4FA",
      border: "#45475A",
      folders: ["#F38BA8","#FAB387","#F9E2AF","#A6E3A1","#89DCEB","#89B4FA","#CBA6F7","#F5C2E7"],
      headings: ["#F38BA8","#F9E2AF","#A6E3A1","#89DCEB","#89B4FA","#CBA6F7"],
    },
    label: "Soft pastels — modern & approachable",
    emoji: "🍡"
  },
  "Rosé Pine": {
    light: {
      bg: "#FAF4ED", bgSecondary: "#F2E9E1", bgTertiary: "#EBE0D8",
      text: "#575279", textMuted: "#797593", textFaint: "#9893A5",
      accent: "#D7827E", accentSecondary: "#56949F", accentTertiary: "#907AA9",
      border: "#DFD7CE",
      folders: ["#D7827E","#EA9D34","#56949F","#907AA9","#B4637A","#286983","#D7827E","#56949F"],
      headings: ["#B4637A","#EA9D34","#56949F","#286983","#907AA9","#D7827E"],
    },
    dark: {
      bg: "#191724", bgSecondary: "#1F1D2E", bgTertiary: "#26233A",
      text: "#E0DEF4", textMuted: "#908CAA", textFaint: "#6E6A86",
      accent: "#EBBCBA", accentSecondary: "#9CCFD8", accentTertiary: "#C4A7E7",
      border: "#393552",
      folders: ["#EBBCBA","#F6C177","#9CCFD8","#C4A7E7","#EB6F92","#31748F","#EBBCBA","#9CCFD8"],
      headings: ["#EB6F92","#F6C177","#9CCFD8","#31748F","#C4A7E7","#EBBCBA"],
    },
    label: "Dusky romantic — atmospheric & moody",
    emoji: "🌹"
  },
  "Tokyo Night": {
    light: {
      bg: "#D5D6DB", bgSecondary: "#CBCCD1", bgTertiary: "#C0C1C7",
      text: "#343B59", textMuted: "#4C5272", textFaint: "#7A7F95",
      accent: "#8C6C3E", accentSecondary: "#33635C", accentTertiary: "#34548A",
      border: "#B8B9BF",
      folders: ["#8C4351","#965027","#8F5E15","#33635C","#166775","#34548A","#5A4A78","#7E5B6A"],
      headings: ["#8C4351","#8F5E15","#33635C","#166775","#34548A","#5A4A78"],
    },
    dark: {
      bg: "#1A1B26", bgSecondary: "#1F2029", bgTertiary: "#292A37",
      text: "#A9B1D6", textMuted: "#737AA2", textFaint: "#545C7E",
      accent: "#E0AF68", accentSecondary: "#9ECE6A", accentTertiary: "#7AA2F7",
      border: "#3B3D57",
      folders: ["#F7768E","#FF9E64","#E0AF68","#9ECE6A","#73DACA","#7AA2F7","#BB9AF7","#C0A0DC"],
      headings: ["#F7768E","#E0AF68","#9ECE6A","#73DACA","#7AA2F7","#BB9AF7"],
    },
    label: "Muted neon — the after-hours option",
    emoji: "🌃"
  }
};

const fontPairings = [
  { heading: "'Geist', sans-serif", body: "'Atkinson Hyperlegible', sans-serif", mono: "'JetBrains Mono', monospace", label: "Geist + Atkinson", short: "G+A" },
  { heading: "'Fira Sans', sans-serif", body: "'Atkinson Hyperlegible', sans-serif", mono: "'JetBrains Mono', monospace", label: "Fira + Atkinson", short: "F+A" },
  { heading: "'Geist', sans-serif", body: "'Fira Sans', sans-serif", mono: "'Geist Mono', monospace", label: "Geist + Fira", short: "G+F" },
];

export default function HerstelMoodBoard() {
  const [activePalette, setActivePalette] = useState("Warm");
  const [mode, setMode] = useState("light");
  const [activeFont, setActiveFont] = useState(0);
  const [activeSection, setActiveSection] = useState("palette");

  const p = palettes[activePalette][mode];
  const f = fontPairings[activeFont];

  const sections = [
    { id: "palette", label: "Palettes" },
    { id: "type", label: "Typography" },
    { id: "ui", label: "UI Elements" },
    { id: "editor", label: "Editor" },
    { id: "roadmap", label: "Roadmap" },
  ];

  return (
    <div style={{
      background: p.bg, color: p.text, minHeight: "100vh",
      fontFamily: f.body, transition: "all 0.35s ease",
    }}>
      {/* Sticky Header */}
      <div style={{
        position: "sticky", top: 0, zIndex: 10,
        background: p.bgSecondary, borderBottom: `1px solid ${p.border}`,
        padding: "16px 24px", display: "flex", alignItems: "center",
        justifyContent: "space-between", flexWrap: "wrap", gap: "12px",
        backdropFilter: "blur(8px)",
      }}>
        <div style={{ display: "flex", alignItems: "baseline", gap: "10px" }}>
          <span style={{ fontFamily: f.heading, fontSize: "22px", fontWeight: 700, letterSpacing: "-0.5px" }}>
            Herstel
          </span>
          <span style={{ color: p.textFaint, fontSize: "11px", fontFamily: f.mono }}>
            mood board v2
          </span>
        </div>
        <div style={{ display: "flex", gap: "6px", alignItems: "center" }}>
          <button onClick={() => setMode(mode === "light" ? "dark" : "light")} style={{
            background: p.bgTertiary, color: p.text, border: `1px solid ${p.border}`,
            borderRadius: "6px", padding: "5px 12px", cursor: "pointer", fontSize: "12px",
            fontFamily: f.mono, transition: "all 0.2s"
          }}>
            {mode === "light" ? "☀ Light" : "☾ Dark"}
          </button>
        </div>
      </div>

      {/* Tab Nav */}
      <div style={{
        display: "flex", gap: "2px", padding: "12px 24px 0",
        borderBottom: `1px solid ${p.border}`, flexWrap: "wrap",
      }}>
        {sections.map(s => (
          <button key={s.id} onClick={() => setActiveSection(s.id)} style={{
            background: activeSection === s.id ? p.bg : "transparent",
            color: activeSection === s.id ? p.accent : p.textMuted,
            border: "none", borderBottom: activeSection === s.id ? `2px solid ${p.accent}` : "2px solid transparent",
            padding: "8px 16px", cursor: "pointer", fontSize: "12px",
            fontFamily: f.heading, fontWeight: 600, transition: "all 0.15s",
            marginBottom: "-1px",
          }}>
            {s.label}
          </button>
        ))}
      </div>

      <div style={{ maxWidth: "880px", margin: "0 auto", padding: "24px 24px 40px" }}>

        {/* ===== PALETTES ===== */}
        {activeSection === "palette" && (
          <>
            <div style={{ marginBottom: "24px" }}>
              <h2 style={{ fontFamily: f.heading, fontSize: "11px", fontWeight: 600, textTransform: "uppercase", letterSpacing: "1.5px", color: p.textMuted, marginBottom: "12px" }}>
                Select Palette Preset ({Object.keys(palettes).length} total)
              </h2>
              <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(130px, 1fr))", gap: "8px" }}>
                {Object.entries(palettes).map(([name, pal]) => {
                  const prev = pal[mode];
                  const active = activePalette === name;
                  return (
                    <button key={name} onClick={() => setActivePalette(name)} style={{
                      background: active ? p.accent + "18" : p.bgSecondary,
                      border: `1.5px solid ${active ? p.accent : p.border}`,
                      borderRadius: "8px", padding: "12px 10px", cursor: "pointer",
                      textAlign: "left", transition: "all 0.2s",
                    }}>
                      <div style={{ display: "flex", alignItems: "center", gap: "6px", marginBottom: "8px" }}>
                        <span style={{ fontSize: "14px" }}>{pal.emoji}</span>
                        <span style={{ fontFamily: f.heading, fontSize: "12px", fontWeight: 600, color: active ? p.accent : p.text }}>
                          {name}
                        </span>
                      </div>
                      <div style={{ display: "flex", gap: "2px" }}>
                        {[prev.bg, prev.bgSecondary, prev.accent, prev.accentSecondary, prev.accentTertiary].map((c, i) => (
                          <div key={i} style={{ width: "100%", height: "14px", borderRadius: i === 0 ? "3px 0 0 3px" : i === 4 ? "0 3px 3px 0" : "0", background: c }} />
                        ))}
                      </div>
                    </button>
                  );
                })}
              </div>
              <p style={{ color: p.textFaint, fontSize: "11px", marginTop: "8px", fontStyle: "italic" }}>
                {palettes[activePalette].label}
              </p>
            </div>

            {/* Core swatches */}
            <div style={{ marginBottom: "24px" }}>
              <h2 style={{ fontFamily: f.heading, fontSize: "11px", fontWeight: 600, textTransform: "uppercase", letterSpacing: "1.5px", color: p.textMuted, marginBottom: "12px" }}>
                Core Colors — {activePalette} {mode}
              </h2>
              <div style={{ display: "flex", gap: "6px", flexWrap: "wrap" }}>
                {[
                  { c: p.bg, l: "BG" }, { c: p.bgSecondary, l: "BG2" }, { c: p.bgTertiary, l: "BG3" },
                  { c: p.text, l: "Text" }, { c: p.textMuted, l: "Muted" }, { c: p.textFaint, l: "Faint" },
                  { c: p.accent, l: "Accent" }, { c: p.accentSecondary, l: "Acc 2" }, { c: p.accentTertiary, l: "Acc 3" },
                  { c: p.border, l: "Border" },
                ].map(({ c, l }) => (
                  <div key={l} style={{ textAlign: "center" }}>
                    <div style={{
                      width: "52px", height: "52px", borderRadius: "8px",
                      background: c, border: `1px solid ${p.border}`,
                      boxShadow: "0 1px 3px rgba(0,0,0,0.08)"
                    }} />
                    <div style={{ fontSize: "9px", color: p.textFaint, marginTop: "4px", fontFamily: f.mono }}>{l}</div>
                    <div style={{ fontSize: "8px", color: p.textFaint, fontFamily: f.mono }}>{c}</div>
                  </div>
                ))}
              </div>
            </div>

            {/* Folder colors */}
            <div>
              <h2 style={{ fontFamily: f.heading, fontSize: "11px", fontWeight: 600, textTransform: "uppercase", letterSpacing: "1.5px", color: p.textMuted, marginBottom: "12px" }}>
                Folder Color Rotation
              </h2>
              <div style={{ display: "flex", gap: "16px", flexWrap: "wrap" }}>
                <div style={{ background: p.bgSecondary, borderRadius: "8px", padding: "14px", border: `1px solid ${p.border}`, flex: "1", minWidth: "220px" }}>
                  {["Projects", "Daily Notes", "Templates", "Reference", "Archive", "Personal", "Work", "Learning"].map((name, i) => (
                    <div key={name} style={{ display: "flex", alignItems: "center", gap: "8px", padding: "4px 6px", fontSize: "13px" }}>
                      <span style={{ color: p.folders[i], fontSize: "13px" }}>▸ 📁</span>
                      <span>{name}</span>
                    </div>
                  ))}
                </div>
                <div style={{ flex: "1", minWidth: "220px" }}>
                  <div style={{ display: "flex", gap: "4px", marginBottom: "8px" }}>
                    {p.folders.map((c, i) => (
                      <div key={i} style={{ flex: 1, height: "28px", borderRadius: "4px", background: c }} />
                    ))}
                  </div>
                  <p style={{ color: p.textFaint, fontSize: "10px", fontFamily: f.mono, lineHeight: 1.5 }}>
                    8-color curated rotation per preset. Colors always harmonize with the active palette.
                  </p>
                </div>
              </div>
            </div>
          </>
        )}

        {/* ===== TYPOGRAPHY ===== */}
        {activeSection === "type" && (
          <>
            <div style={{ marginBottom: "20px" }}>
              <h2 style={{ fontFamily: f.heading, fontSize: "11px", fontWeight: 600, textTransform: "uppercase", letterSpacing: "1.5px", color: p.textMuted, marginBottom: "12px" }}>
                Font Pairing
              </h2>
              <div style={{ display: "flex", gap: "8px", flexWrap: "wrap" }}>
                {fontPairings.map((fp, i) => (
                  <button key={i} onClick={() => setActiveFont(i)} style={{
                    background: activeFont === i ? p.accent : p.bgSecondary,
                    color: activeFont === i ? (mode === "light" ? "#fff" : palettes[activePalette].dark.bg) : p.textMuted,
                    border: `1px solid ${activeFont === i ? p.accent : p.border}`,
                    borderRadius: "6px", padding: "6px 14px", cursor: "pointer",
                    fontSize: "11px", fontFamily: "inherit", transition: "all 0.2s"
                  }}>
                    {fp.label}
                  </button>
                ))}
              </div>
            </div>

            <div style={{ background: p.bgSecondary, borderRadius: "8px", padding: "24px", border: `1px solid ${p.border}`, marginBottom: "20px" }}>
              {p.headings.slice(0, 6).map((hc, i) => (
                <div key={i} style={{
                  fontFamily: f.heading, fontWeight: i === 0 ? 700 : 600,
                  fontSize: ["26px", "22px", "18px", "16px", "14px", "13px"][i],
                  color: hc, marginBottom: i < 5 ? "6px" : 0, letterSpacing: "-0.3px",
                  opacity: i > 3 ? 0.9 : 1,
                }}>
                  {"#".repeat(i + 1)} Heading {i + 1}
                </div>
              ))}
            </div>

            <div style={{ background: p.bgSecondary, borderRadius: "8px", padding: "24px", border: `1px solid ${p.border}` }}>
              <p style={{ fontFamily: f.body, fontSize: "14px", lineHeight: 1.75, color: p.text, margin: "0 0 12px", maxWidth: "600px" }}>
                Body text in {f.body.split("'")[1]}. Your notes will look like this day to day — legible, warm, and easy on the eyes for long sessions. The typeface balances clarity with personality.
              </p>
              <p style={{ fontFamily: f.body, fontSize: "14px", lineHeight: 1.75, color: p.textMuted, margin: "0 0 16px", maxWidth: "600px" }}>
                Secondary text appears in muted tones, creating clear visual hierarchy without competing for attention.
              </p>
              <div style={{ display: "flex", gap: "8px", flexWrap: "wrap", alignItems: "center" }}>
                <code style={{
                  fontFamily: f.mono, fontSize: "12px", background: p.bgTertiary,
                  color: p.accentSecondary, padding: "3px 8px", borderRadius: "4px",
                  border: `1px solid ${p.border}`
                }}>
                  inline code
                </code>
                <span style={{ color: p.textFaint, fontSize: "11px" }}>in</span>
                <span style={{ fontFamily: f.mono, fontSize: "11px", color: p.textMuted }}>
                  {f.mono.split("'")[1]}
                </span>
              </div>
            </div>
          </>
        )}

        {/* ===== UI ELEMENTS ===== */}
        {activeSection === "ui" && (
          <>
            <div style={{ display: "flex", gap: "16px", flexWrap: "wrap", marginBottom: "20px" }}>
              <div style={{ background: p.bgSecondary, borderRadius: "8px", padding: "16px", border: `1px solid ${p.border}`, flex: "1", minWidth: "240px" }}>
                <div style={{ fontSize: "10px", color: p.textFaint, marginBottom: "10px", fontFamily: f.mono, textTransform: "uppercase", letterSpacing: "1px" }}>
                  Checkboxes
                </div>
                {[
                  { label: "Completed task", icon: "✓", color: p.accentSecondary, bg: p.accentSecondary + "20", strike: false },
                  { label: "Open task", icon: "", color: p.border, bg: "transparent", strike: false },
                  { label: "Cancelled task", icon: "✕", color: p.textFaint, bg: "transparent", strike: true },
                  { label: "In progress", icon: "◐", color: p.accentTertiary, bg: p.accentTertiary + "15", strike: false },
                  { label: "Important", icon: "!", color: p.accent, bg: p.accent + "15", strike: false },
                ].map((item, i) => (
                  <div key={i} style={{ display: "flex", alignItems: "center", gap: "8px", padding: "4px 0", fontSize: "13px" }}>
                    <span style={{
                      width: "18px", height: "18px", borderRadius: "4px",
                      border: `1.5px solid ${item.color}`, background: item.bg,
                      display: "flex", alignItems: "center", justifyContent: "center",
                      fontSize: "11px", fontWeight: 700, color: item.color, flexShrink: 0,
                    }}>
                      {item.icon}
                    </span>
                    <span style={{
                      color: item.strike ? p.textFaint : p.text,
                      textDecoration: item.strike ? "line-through" : "none",
                    }}>{item.label}</span>
                  </div>
                ))}
              </div>

              <div style={{ background: p.bgSecondary, borderRadius: "8px", padding: "16px", border: `1px solid ${p.border}`, flex: "1", minWidth: "240px" }}>
                <div style={{ fontSize: "10px", color: p.textFaint, marginBottom: "10px", fontFamily: f.mono, textTransform: "uppercase", letterSpacing: "1px" }}>
                  Frontmatter / Properties
                </div>
                <div style={{
                  background: p.bgTertiary, borderRadius: "6px", padding: "12px",
                  fontFamily: f.mono, fontSize: "11px", lineHeight: 1.9,
                  border: `1px solid ${p.border}`
                }}>
                  <div><span style={{ color: p.accentTertiary }}>title:</span> <span style={{ color: p.text }}>Project Notes</span></div>
                  <div><span style={{ color: p.accentTertiary }}>date:</span> <span style={{ color: p.accentSecondary }}>2026-03-12</span></div>
                  <div><span style={{ color: p.accentTertiary }}>tags:</span> <span style={{ color: p.accent }}>design</span>, <span style={{ color: p.accent }}>obsidian</span></div>
                  <div><span style={{ color: p.accentTertiary }}>status:</span> <span style={{ color: p.accentSecondary }}>in-progress</span></div>
                  <div><span style={{ color: p.accentTertiary }}>priority:</span> <span style={{ color: p.accent }}>high</span></div>
                </div>
              </div>
            </div>

            <div style={{ marginBottom: "20px" }}>
              <div style={{ fontSize: "10px", color: p.textFaint, marginBottom: "10px", fontFamily: f.mono, textTransform: "uppercase", letterSpacing: "1px" }}>
                Callout Styles
              </div>
              <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
                {[
                  { icon: "ℹ", color: p.accentTertiary, title: "Info" },
                  { icon: "💡", color: p.accentSecondary, title: "Tip" },
                  { icon: "⚠", color: p.accent, title: "Warning" },
                ].map(callout => (
                  <div key={callout.title} style={{
                    background: callout.color + "10",
                    borderLeft: `3px solid ${callout.color}`,
                    borderRadius: "0 6px 6px 0", padding: "10px 14px",
                  }}>
                    <div style={{ fontSize: "12px", fontWeight: 600, color: callout.color, marginBottom: "2px", fontFamily: f.heading }}>
                      {callout.icon} {callout.title}
                    </div>
                    <div style={{ fontSize: "12px", color: p.text, lineHeight: 1.5 }}>
                      Callout content styled to match the {activePalette} palette.
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <div style={{ fontSize: "10px", color: p.textFaint, marginBottom: "10px", fontFamily: f.mono, textTransform: "uppercase", letterSpacing: "1px" }}>
                Sidebar Preview
              </div>
              <div style={{ background: p.bgSecondary, borderRadius: "8px", border: `1px solid ${p.border}`, overflow: "hidden" }}>
                <div style={{ padding: "10px 12px", borderBottom: `1px solid ${p.border}` }}>
                  <span style={{ fontSize: "11px", fontFamily: f.mono, color: p.textFaint }}>VAULT NAME</span>
                </div>
                {["Projects", "Daily Notes", "Templates", "Reference"].map((name, i) => (
                  <div key={name} style={{
                    display: "flex", alignItems: "center", gap: "8px",
                    padding: "6px 12px", fontSize: "13px",
                    background: i === 0 ? p.accent + "12" : "transparent",
                    borderLeft: i === 0 ? `2px solid ${p.accent}` : "2px solid transparent",
                  }}>
                    <span style={{ color: p.folders[i], fontSize: "12px" }}>📁</span>
                    <span style={{ color: i === 0 ? p.accent : p.text, fontWeight: i === 0 ? 500 : 400 }}>{name}</span>
                  </div>
                ))}
                <div style={{ padding: "4px 12px 8px" }}>
                  {["Meeting notes.md", "Ideas.md", "Reading list.md"].map((file) => (
                    <div key={file} style={{ padding: "4px 8px 4px 24px", fontSize: "12px", color: p.textMuted }}>
                      {file}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </>
        )}

        {/* ===== EDITOR ===== */}
        {activeSection === "editor" && (
          <>
            <div style={{ fontSize: "10px", color: p.textFaint, marginBottom: "10px", fontFamily: f.mono, textTransform: "uppercase", letterSpacing: "1px" }}>
              Editor Preview — Active Line Highlight
            </div>
            <div style={{
              background: p.bgSecondary, borderRadius: "8px", padding: "24px",
              border: `1px solid ${p.border}`, fontFamily: f.body, fontSize: "14px", lineHeight: 2,
            }}>
              <div style={{ color: p.headings[0], fontFamily: f.heading, fontSize: "24px", fontWeight: 700, marginBottom: "4px", lineHeight: 1.3 }}>
                # Herstel Theme Notes
              </div>
              <div style={{ color: p.text, padding: "2px 0" }}>
                This theme prioritizes <span style={{ color: p.accent, fontWeight: 600 }}>**warmth**</span> and{" "}
                <span style={{ color: p.accent, fontWeight: 600 }}>**clarity**</span> over flashiness.
              </div>
              <div style={{
                color: p.text, padding: "4px 10px", margin: "2px -10px",
                borderRadius: "4px", background: p.accent + "12",
                borderLeft: `2px solid ${p.accent}40`,
              }}>
                Every element should feel like it belongs. <span style={{ color: p.textFaint, fontSize: "11px", fontFamily: f.mono }}>← active line</span>
              </div>
              <div style={{ color: p.text, padding: "2px 0" }}>
                The color palette adapts via <code style={{
                  fontFamily: f.mono, fontSize: "12px", background: p.bgTertiary,
                  padding: "1px 6px", borderRadius: "3px", color: p.accentSecondary,
                  border: `1px solid ${p.border}`,
                }}>Style Settings</code> integration.
              </div>
              <div style={{ height: "8px" }} />
              <div style={{ color: p.headings[1], fontFamily: f.heading, fontSize: "19px", fontWeight: 600, marginBottom: "2px", lineHeight: 1.3 }}>
                ## Six Palette Presets
              </div>
              <div style={{ color: p.text, padding: "2px 0" }}>
                From the signature <span style={{ color: p.accent }}>Warm</span> cream to muted{" "}
                <span style={{ color: p.accentTertiary }}>Tokyo Night</span> neons.
              </div>
              <div style={{ height: "8px" }} />
              <div style={{
                background: p.accentTertiary + "10", borderLeft: `3px solid ${p.accentTertiary}`,
                borderRadius: "0 6px 6px 0", padding: "8px 12px", margin: "4px 0",
              }}>
                <span style={{ color: p.accentTertiary, fontWeight: 600, fontSize: "12px" }}>ℹ Note</span>
                <div style={{ color: p.text, fontSize: "13px", marginTop: "2px" }}>
                  Remember to test in both light and dark modes.
                </div>
              </div>
              <div style={{ height: "4px" }} />
              <div style={{ padding: "2px 0", display: "flex", alignItems: "center", gap: "8px" }}>
                <span style={{
                  width: "16px", height: "16px", borderRadius: "3px",
                  border: `1.5px solid ${p.accentSecondary}`, background: p.accentSecondary + "20",
                  display: "inline-flex", alignItems: "center", justifyContent: "center",
                  fontSize: "10px", fontWeight: 700, color: p.accentSecondary,
                }}>✓</span>
                <span style={{ color: p.text }}>Ship the theme</span>
              </div>
              <div style={{ padding: "2px 0", display: "flex", alignItems: "center", gap: "8px" }}>
                <span style={{
                  width: "16px", height: "16px", borderRadius: "3px",
                  border: `1.5px solid ${p.border}`,
                  display: "inline-flex", alignItems: "center", justifyContent: "center",
                }} />
                <span style={{ color: p.text }}>Write documentation</span>
              </div>
            </div>

            <div style={{ marginTop: "20px" }}>
              <div style={{ fontSize: "10px", color: p.textFaint, marginBottom: "10px", fontFamily: f.mono, textTransform: "uppercase", letterSpacing: "1px" }}>
                Code Block
              </div>
              <div style={{
                background: p.bgTertiary, borderRadius: "8px", padding: "16px",
                border: `1px solid ${p.border}`, fontFamily: f.mono, fontSize: "12px", lineHeight: 1.8,
              }}>
                <div><span style={{ color: p.accentTertiary }}>const</span> <span style={{ color: p.text }}>theme</span> <span style={{ color: p.textMuted }}>=</span> <span style={{ color: p.accentSecondary }}>"{`herstel`}"</span><span style={{ color: p.textMuted }}>;</span></div>
                <div><span style={{ color: p.accentTertiary }}>const</span> <span style={{ color: p.text }}>palette</span> <span style={{ color: p.textMuted }}>=</span> <span style={{ color: p.accentSecondary }}>"{activePalette.toLowerCase()}"</span><span style={{ color: p.textMuted }}>;</span></div>
                <div><span style={{ color: p.accentTertiary }}>const</span> <span style={{ color: p.text }}>mode</span> <span style={{ color: p.textMuted }}>=</span> <span style={{ color: p.accentSecondary }}>"{mode}"</span><span style={{ color: p.textMuted }}>;</span></div>
              </div>
            </div>
          </>
        )}

        {/* ===== ROADMAP ===== */}
        {activeSection === "roadmap" && (
          <>
            <div style={{ fontSize: "10px", color: p.textFaint, marginBottom: "16px", fontFamily: f.mono, textTransform: "uppercase", letterSpacing: "1px" }}>
              5-Phase Build Plan — Each phase produces a working theme
            </div>
            {[
              { phase: "1", title: "Foundation", time: "2–3 hrs", desc: "CSS variables, background/text/border colors for all 6 palettes in light + dark. File structure (theme.css + manifest.json).", color: p.headings[0] },
              { phase: "2", title: "Typography", time: "1–2 hrs", desc: "Font stack with @font-face, heading hierarchy with per-level colors, inline code, code blocks, line heights, content width.", color: p.headings[1] },
              { phase: "3", title: "Sidebar & Nav", time: "2–3 hrs", desc: "File explorer styling, colored folder rotation via nth-child, tab bar, status bar, hover/active states.", color: p.headings[2] },
              { phase: "4", title: "Editor Polish", time: "3–4 hrs", desc: "Custom checkboxes, frontmatter styling, active line highlight, callout restyling, modals and settings panels.", color: p.headings[3] },
              { phase: "5", title: "Style Settings", time: "3–4 hrs", desc: "YAML config block, palette presets as class toggles, font dropdowns, feature toggles, cross-combo testing.", color: p.headings[4] },
            ].map(({ phase, title, time, desc, color }) => (
              <div key={phase} style={{
                display: "flex", gap: "14px", marginBottom: "10px",
                background: p.bgSecondary, borderRadius: "8px",
                padding: "14px 16px", border: `1px solid ${p.border}`,
                borderLeft: `3px solid ${color}`,
              }}>
                <div style={{ fontFamily: f.mono, fontSize: "20px", fontWeight: 700, color, minWidth: "24px", lineHeight: 1 }}>
                  {phase}
                </div>
                <div style={{ flex: 1 }}>
                  <div style={{ display: "flex", alignItems: "baseline", gap: "8px", marginBottom: "4px" }}>
                    <span style={{ fontFamily: f.heading, fontWeight: 600, fontSize: "14px", color: p.text }}>{title}</span>
                    <span style={{ fontFamily: f.mono, fontSize: "10px", color: p.textFaint }}>{time}</span>
                  </div>
                  <div style={{ fontSize: "12px", color: p.textMuted, lineHeight: 1.5 }}>{desc}</div>
                </div>
              </div>
            ))}
            <div style={{
              marginTop: "16px", padding: "12px 14px", borderRadius: "6px",
              background: p.accentSecondary + "10", borderLeft: `3px solid ${p.accentSecondary}`,
              fontSize: "12px", color: p.text, lineHeight: 1.5,
            }}>
              <strong>Total estimated time:</strong> 11–16 hours across all phases. Each phase produces a usable theme — you can ship at any point and keep iterating.
            </div>
          </>
        )}

        {/* Footer */}
        <div style={{
          textAlign: "center", padding: "20px 0 0", color: p.textFaint,
          fontSize: "10px", fontFamily: f.mono, borderTop: `1px solid ${p.border}`,
          marginTop: "28px"
        }}>
          Herstel — 6 palettes · 3 font pairings · {mode} mode · Toggle everything above
        </div>
      </div>
    </div>
  );
}
