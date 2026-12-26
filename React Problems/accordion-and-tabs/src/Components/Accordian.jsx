import { useState } from "react"

export default function Accordian({ items }) {
    const [openId, setOpenId] = useState(null)
    function toggleOpen(id) {
        if (openId === id) {
            setOpenId(null)
        }
        else {
            setOpenId(id)
        }
    }
    return (
        <section>
            <h2>
                Accordian
            </h2>
            {
                items.map((item) => (
                    <div key={item.id}>
                        <button type="button" onClick={() => toggleOpen(item.id)}>
                            {item.question}
                        </button>
                        {openId === item.id && <p>{item.answer}</p>}
                    </div>
                ))
            }
        </section>
    )
}