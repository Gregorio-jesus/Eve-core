"use client";

import styles from "./Sidebar.module.css";

const socialLinks = [
    { icon: "/icons/x.png", label: "Twitter" },
    { icon: "/icons/discord.png", label: "Discord" },
    { icon: "/icons/twitch.png", label: "Twitch" },
    { icon: "/icons/youtube.png", label: "YouTube" },
];

export default function Sidebar() {
    const handleMouseEnter = (e: React.MouseEvent<HTMLDivElement>, label: string) => {
        const tooltip = document.createElement("div");
        tooltip.textContent = label;
        tooltip.className = styles.tooltip;
        const rect = (e.currentTarget as HTMLDivElement).getBoundingClientRect();
        tooltip.style.top = rect.top + rect.height / 2 - 10 + "px";
        tooltip.style.left = rect.right + 10 + "px";
        tooltip.dataset.tooltipEl = "true";
        document.body.appendChild(tooltip);
    };

    const handleMouseLeave = () => {
        document.querySelectorAll(`[data-tooltip-el="true"]`).forEach((t) => t.remove());
    };

    return (
        <aside className={styles.sidebar}>
            <div className={styles.logo}>E</div>
            <div className={styles.divider}></div>
            <div className={styles.social}>
                {socialLinks.map((s) => (
                    <div
                        key={s.label}
                        className={styles.icon}
                        onMouseEnter={(e) => handleMouseEnter(e, s.label)}
                        onMouseLeave={handleMouseLeave}
                    >
                        <img src={s.icon} alt={s.label} width={18} height={18} />
                    </div>
                ))}
            </div>
        </aside>
    );
}
