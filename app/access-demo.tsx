"use client";

import { useState } from "react";
import { demoText, type Lang } from "./content";

const accounts = [
  { id: 1042, owner: "Elif K.", balance: 12450 },
  { id: 1043, owner: "Mert A.", balance: 86200 },
  { id: 1044, owner: "Zeynep T.", balance: 3175 },
];

export default function AccessDemo({ lang }: { lang: Lang }) {
  const t = demoText[lang];
  const [id, setId] = useState(1042);
  const [checked, setChecked] = useState(false);
  const account = accounts.find((a) => a.id === id)!;
  const own = id === 1042;
  const denied = !own && checked;
  const state = own ? "own" : denied ? "safe" : "leak";
  const money = `${account.balance.toLocaleString(lang === "tr" ? "tr-TR" : "en-US")} TL`;

  return (
    <section className="demo" aria-labelledby="demo-title">
      <div className="wrap demo-grid">
        <div>
          <h2 id="demo-title">{t.title}</h2>
          <p className="demo-lead">{t.lead}</p>
          <fieldset className="demo-accounts">
            <legend>{t.pick}</legend>
            {accounts.map((a) => (
              <label key={a.id}>
                <input type="radio" name="account" checked={id === a.id} onChange={() => setId(a.id)} />
                <span>
                  {a.id}
                  {a.id === 1042 && <small> ({t.own})</small>}
                </span>
              </label>
            ))}
          </fieldset>
          <button type="button" role="switch" aria-checked={checked} className="demo-switch" onClick={() => setChecked(!checked)}>
            <span className="track" aria-hidden="true" />
            {t.toggle}: <strong>{checked ? t.on : t.off}</strong>
          </button>
        </div>

        <div className={`demo-screen ${state}`}>
          <p className="demo-label">{t.request}</p>
          <code className="demo-request">
            GET /api/accounts/<b>{id}</b>
          </code>
          <p className="demo-label">{t.response}</p>
          <p className="demo-status">{denied ? "403 Forbidden" : "200 OK"}</p>
          <div className="demo-body">
            {denied ? (
              <p>{t.denied}</p>
            ) : (
              <dl>
                <div><dt>{t.owner}</dt><dd>{account.owner}</dd></div>
                <div><dt>{t.balance}</dt><dd>{money}</dd></div>
              </dl>
            )}
          </div>
          <p className="demo-explain" aria-live="polite">
            {own ? t.explainOwn : denied ? t.explainSafe : t.explainLeak}
          </p>
          <p className="demo-note">{t.note}</p>
        </div>
      </div>
    </section>
  );
}
