import { useState } from "react";

export default function ContentTabs({ items = [] }) {
    const [activeTabId, setActiveTabId] = useState(items[0]?.id);
    const activeTab = items.find(tab => tab.id === activeTabId) ?? items[0];

    return (
        <section>
            <h2>Content Tabs</h2>

            {items.map(tab => {
                const isActive = tab.id === activeTab?.id;

                return (
                    <button
                        key={tab.id}
                        type="button"
                        aria-pressed={isActive}
                        onClick={() => setActiveTabId(tab.id)}
                        style={isActive ? { backgroundColor: "#2563eb", color: "white" } : undefined}
                    >
                        {tab.label}
                    </button>
                );
            })}

            {activeTab && <p>{activeTab.content}</p>}
        </section>
    );
}