module.exports = [
"[project]/src/lib/content.ts [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

/**
 * PONO — Testi centralizzati.
 * Modifica qui tutte le stringhe senza toccare i componenti.
 * Struttura predisposta per l'internazionalizzazione (IT / EN).
 */ __turbopack_context__.s([
    "content",
    ()=>content
]);
const content = {
    meta: {
        title: "PONO — Coming Soon",
        description: "La piattaforma che mette in contatto business owner, operatori della ristorazione ed enti certificatori. Iscriviti per essere tra i primi."
    },
    hero: {
        badge: "In arrivo",
        headline: "Il futuro della ristorazione\ninizia da una connessione.",
        subheadline: "PONO è la piattaforma B2B che collega business owner, operatori del settore ristorazione ed enti certificatori in un unico ecosistema professionale.",
        cta: "Iscriviti alla lista d'attesa",
        scrollHint: "Scopri di più"
    },
    valueProps: {
        title: "Chi è PONO per te?",
        items: [
            {
                id: "business_owner",
                icon: "🏪",
                title: "Business Owner",
                description: "Trova fornitori certificati, consulenti e professionisti del settore selezionati. Gestisci le tue relazioni commerciali in un unico posto.",
                tag: "Proprietari di locali e attività"
            },
            {
                id: "restaurant_operator",
                icon: "👨‍🍳",
                title: "Operatori della Ristorazione",
                description: "Chef, fornitori, staff e consulenti: costruisci la tua rete professionale e accedi a nuove opportunità di collaborazione.",
                tag: "Chef, fornitori, consulenti, staff"
            },
            {
                id: "certifier",
                icon: "✅",
                title: "Enti Certificatori",
                description: "Porta le tue certificazioni dove servono davvero. Connettiti con le aziende che cercano qualità verificata e standardizzata.",
                tag: "Organismi di certificazione"
            }
        ]
    },
    howItWorks: {
        title: "Come funziona",
        steps: [
            {
                number: "01",
                title: "Crea il tuo profilo",
                description: "Registrati come business owner, operatore o ente certificatore. Il profilo è il tuo biglietto da visita professionale."
            },
            {
                number: "02",
                title: "Connettiti con i giusti",
                description: "Il nostro sistema di matching ti suggerisce partner, fornitori e certificatori in linea con il tuo settore e le tue esigenze."
            },
            {
                number: "03",
                title: "Costruisci relazioni reali",
                description: "Scambia documenti, gestisci collaborazioni e mantieni un registro verificato delle tue relazioni commerciali."
            }
        ]
    },
    emailCapture: {
        title: "Sii tra i primi ad accedere.",
        subtitle: "PONO apre a inviti limitati. Lascia la tua email e ti avvisiamo quando è il tuo momento.",
        categories: [
            {
                value: "business_owner",
                label: "Business Owner"
            },
            {
                value: "restaurant_operator",
                label: "Operatore della Ristorazione"
            },
            {
                value: "certifier",
                label: "Ente Certificatore"
            }
        ],
        fields: {
            name: "Nome (opzionale)",
            email: "Indirizzo email",
            category: "Sono un/a...",
            privacy: "Ho letto e accetto la <a>Privacy Policy</a>. Acconsento al trattamento dei miei dati per essere ricontattato/a in merito al lancio di PONO."
        },
        submit: "Iscriviti alla lista d'attesa",
        submitting: "Iscrizione in corso...",
        success: {
            title: "Sei dentro!",
            message: "Grazie per esserti iscritto/a. Ti avvisiamo non appena PONO sarà disponibile."
        },
        error: {
            generic: "Qualcosa è andato storto. Riprova tra qualche minuto o scrivici a info@pono.it.",
            duplicate: "Sei già in lista! Ti avviseremo al lancio."
        },
        validation: {
            emailRequired: "L'indirizzo email è obbligatorio.",
            emailInvalid: "Inserisci un indirizzo email valido.",
            categoryRequired: "Seleziona la tua categoria.",
            privacyRequired: "Devi accettare la Privacy Policy per procedere."
        }
    },
    footer: {
        tagline: "Connettere il mondo della ristorazione.",
        links: {
            privacy: "Privacy Policy",
            contact: "Contatti"
        },
        contactEmail: "info@pono.it",
        social: {
            linkedin: "#",
            instagram: "#"
        }
    }
};
}),
"[project]/src/components/EmailCapture.tsx [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>EmailCapture
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2d$hook$2d$form$2f$dist$2f$index$2e$esm$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/react-hook-form/dist/index.esm.mjs [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$hookform$2f$resolvers$2f$zod$2f$dist$2f$zod$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/@hookform/resolvers/zod/dist/zod.mjs [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__ = __turbopack_context__.i("[project]/node_modules/zod/v4/classic/external.js [app-ssr] (ecmascript) <export * as z>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$content$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/content.ts [app-ssr] (ecmascript)");
"use client";
;
;
;
;
;
;
/* ─── Schema Zod ────────────────────────────────────────────────────── */ const v = __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$content$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["content"].emailCapture.validation;
const subscribeSchema = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].object({
    name: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].string().optional(),
    email: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].string().min(1, v.emailRequired).email(v.emailInvalid),
    category: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].enum([
        "business_owner",
        "restaurant_operator",
        "certifier"
    ], {
        message: v.categoryRequired
    }),
    privacy: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].boolean().refine((val)=>val === true, {
        message: v.privacyRequired
    })
});
function EmailCapture() {
    const [formState, setFormState] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])("idle");
    const [serverMessage, setServerMessage] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])("");
    const ec = __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$content$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["content"].emailCapture;
    const { register, handleSubmit, formState: { errors } } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2d$hook$2d$form$2f$dist$2f$index$2e$esm$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useForm"])({
        resolver: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$hookform$2f$resolvers$2f$zod$2f$dist$2f$zod$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["zodResolver"])(subscribeSchema)
    });
    const onSubmit = async (data)=>{
        setFormState("loading");
        setServerMessage("");
        try {
            const res = await fetch("/api/subscribe", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify(data)
            });
            const json = await res.json();
            if (res.status === 409) {
                setFormState("duplicate");
                return;
            }
            if (!res.ok) {
                setServerMessage(json?.message ?? ec.error.generic);
                setFormState("error");
                return;
            }
            setFormState("success");
        } catch  {
            setServerMessage(ec.error.generic);
            setFormState("error");
        }
    };
    /* ─── Stato success ───────────────────────────────────────────────── */ if (formState === "success") {
        return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            role: "status",
            "aria-live": "polite",
            className: "flex flex-col items-center gap-4 rounded-2xl border border-accent-light bg-accent-light px-8 py-12 text-center",
            children: [
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                    className: "text-4xl",
                    "aria-hidden": "true",
                    children: "🎉"
                }, void 0, false, {
                    fileName: "[project]/src/components/EmailCapture.tsx",
                    lineNumber: 90,
                    columnNumber: 9
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                    className: "font-display text-2xl text-accent-dark",
                    children: ec.success.title
                }, void 0, false, {
                    fileName: "[project]/src/components/EmailCapture.tsx",
                    lineNumber: 93,
                    columnNumber: 9
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                    className: "text-muted max-w-sm",
                    children: ec.success.message
                }, void 0, false, {
                    fileName: "[project]/src/components/EmailCapture.tsx",
                    lineNumber: 96,
                    columnNumber: 9
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/src/components/EmailCapture.tsx",
            lineNumber: 85,
            columnNumber: 7
        }, this);
    }
    /* ─── Stato duplicate ─────────────────────────────────────────────── */ if (formState === "duplicate") {
        return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            role: "status",
            "aria-live": "polite",
            className: "flex flex-col items-center gap-4 rounded-2xl border border-brand-light bg-brand-light px-8 py-12 text-center",
            children: [
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                    className: "text-4xl",
                    "aria-hidden": "true",
                    children: "👋"
                }, void 0, false, {
                    fileName: "[project]/src/components/EmailCapture.tsx",
                    lineNumber: 110,
                    columnNumber: 9
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                    className: "text-brand-dark font-medium",
                    children: ec.error.duplicate
                }, void 0, false, {
                    fileName: "[project]/src/components/EmailCapture.tsx",
                    lineNumber: 113,
                    columnNumber: 9
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/src/components/EmailCapture.tsx",
            lineNumber: 105,
            columnNumber: 7
        }, this);
    }
    /* ─── Form ────────────────────────────────────────────────────────── */ const isLoading = formState === "loading";
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("form", {
        onSubmit: handleSubmit(onSubmit),
        noValidate: true,
        "aria-label": "Modulo iscrizione lista d'attesa PONO",
        className: "flex flex-col gap-6 w-full max-w-lg mx-auto",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "flex flex-col gap-1.5",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                        htmlFor: "name",
                        className: "text-sm font-medium text-pono-text",
                        children: ec.fields.name
                    }, void 0, false, {
                        fileName: "[project]/src/components/EmailCapture.tsx",
                        lineNumber: 131,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                        id: "name",
                        type: "text",
                        autoComplete: "given-name",
                        ...register("name"),
                        disabled: isLoading,
                        className: "rounded-lg border border-border bg-surface px-4 py-3 text-sm text-pono-text placeholder:text-muted focus:outline-none focus:ring-2 focus:ring-brand focus:border-transparent disabled:opacity-50 transition",
                        placeholder: "Mario"
                    }, void 0, false, {
                        fileName: "[project]/src/components/EmailCapture.tsx",
                        lineNumber: 134,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/EmailCapture.tsx",
                lineNumber: 130,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "flex flex-col gap-1.5",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                        htmlFor: "email",
                        className: "text-sm font-medium text-pono-text",
                        children: [
                            ec.fields.email,
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                className: "text-brand ml-0.5",
                                "aria-hidden": "true",
                                children: "*"
                            }, void 0, false, {
                                fileName: "[project]/src/components/EmailCapture.tsx",
                                lineNumber: 149,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/EmailCapture.tsx",
                        lineNumber: 147,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                        id: "email",
                        type: "email",
                        autoComplete: "email",
                        ...register("email"),
                        disabled: isLoading,
                        "aria-invalid": errors.email ? "true" : "false",
                        "aria-describedby": errors.email ? "email-error" : undefined,
                        className: `rounded-lg border px-4 py-3 text-sm text-pono-text placeholder:text-muted focus:outline-none focus:ring-2 focus:ring-brand focus:border-transparent disabled:opacity-50 transition ${errors.email ? "border-red-400 bg-red-50" : "border-border bg-surface"}`,
                        placeholder: "mario@esempio.it"
                    }, void 0, false, {
                        fileName: "[project]/src/components/EmailCapture.tsx",
                        lineNumber: 153,
                        columnNumber: 9
                    }, this),
                    errors.email && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                        id: "email-error",
                        role: "alert",
                        className: "text-xs text-red-600",
                        children: errors.email.message
                    }, void 0, false, {
                        fileName: "[project]/src/components/EmailCapture.tsx",
                        lineNumber: 167,
                        columnNumber: 11
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/EmailCapture.tsx",
                lineNumber: 146,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("fieldset", {
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("legend", {
                        className: "text-sm font-medium text-pono-text mb-3",
                        children: [
                            ec.fields.category,
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                className: "text-brand ml-0.5",
                                "aria-hidden": "true",
                                children: "*"
                            }, void 0, false, {
                                fileName: "[project]/src/components/EmailCapture.tsx",
                                lineNumber: 177,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/EmailCapture.tsx",
                        lineNumber: 175,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "flex flex-col gap-3 sm:flex-row sm:gap-4",
                        "aria-invalid": errors.category ? "true" : "false",
                        "aria-describedby": errors.category ? "category-error" : undefined,
                        children: ec.categories.map((cat)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                                className: "flex items-center gap-3 flex-1 cursor-pointer rounded-xl border border-border bg-surface px-4 py-3 text-sm text-pono-text has-[:checked]:border-brand has-[:checked]:bg-brand-light transition",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                                        type: "radio",
                                        value: cat.value,
                                        ...register("category"),
                                        disabled: isLoading,
                                        className: "accent-brand h-4 w-4 shrink-0"
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/EmailCapture.tsx",
                                        lineNumber: 191,
                                        columnNumber: 15
                                    }, this),
                                    cat.label
                                ]
                            }, cat.value, true, {
                                fileName: "[project]/src/components/EmailCapture.tsx",
                                lineNumber: 187,
                                columnNumber: 13
                            }, this))
                    }, void 0, false, {
                        fileName: "[project]/src/components/EmailCapture.tsx",
                        lineNumber: 181,
                        columnNumber: 9
                    }, this),
                    errors.category && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                        id: "category-error",
                        role: "alert",
                        "aria-live": "polite",
                        className: "mt-1.5 text-xs text-red-600",
                        children: errors.category.message
                    }, void 0, false, {
                        fileName: "[project]/src/components/EmailCapture.tsx",
                        lineNumber: 203,
                        columnNumber: 11
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/EmailCapture.tsx",
                lineNumber: 174,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "flex flex-col gap-1.5",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                        className: "flex items-start gap-3 cursor-pointer",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                                type: "checkbox",
                                ...register("privacy"),
                                disabled: isLoading,
                                "aria-invalid": errors.privacy ? "true" : "false",
                                "aria-describedby": errors.privacy ? "privacy-error" : undefined,
                                className: "accent-brand mt-0.5 h-4 w-4 shrink-0"
                            }, void 0, false, {
                                fileName: "[project]/src/components/EmailCapture.tsx",
                                lineNumber: 217,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                className: "text-xs text-muted leading-relaxed",
                                children: [
                                    "Ho letto e accetto la",
                                    " ",
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("a", {
                                        href: "/privacy-policy",
                                        className: "text-brand underline underline-offset-2 hover:text-brand-dark",
                                        children: "Privacy Policy"
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/EmailCapture.tsx",
                                        lineNumber: 227,
                                        columnNumber: 13
                                    }, this),
                                    ". Acconsento al trattamento dei miei dati per essere ricontattato/a in merito al lancio di PONO."
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/components/EmailCapture.tsx",
                                lineNumber: 225,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/EmailCapture.tsx",
                        lineNumber: 216,
                        columnNumber: 9
                    }, this),
                    errors.privacy && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                        id: "privacy-error",
                        role: "alert",
                        "aria-live": "polite",
                        className: "text-xs text-red-600",
                        children: errors.privacy.message
                    }, void 0, false, {
                        fileName: "[project]/src/components/EmailCapture.tsx",
                        lineNumber: 238,
                        columnNumber: 11
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/EmailCapture.tsx",
                lineNumber: 215,
                columnNumber: 7
            }, this),
            formState === "error" && serverMessage && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                role: "alert",
                "aria-live": "assertive",
                className: "rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700",
                children: serverMessage
            }, void 0, false, {
                fileName: "[project]/src/components/EmailCapture.tsx",
                lineNumber: 251,
                columnNumber: 9
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                type: "submit",
                disabled: isLoading,
                className: "rounded-full bg-brand px-8 py-3.5 text-base font-semibold text-white shadow-md transition-all hover:bg-brand-dark hover:shadow-lg focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand disabled:opacity-60 disabled:cursor-not-allowed",
                children: isLoading ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                    className: "flex items-center justify-center gap-2",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
                            className: "h-4 w-4 animate-spin",
                            viewBox: "0 0 24 24",
                            fill: "none",
                            "aria-hidden": "true",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("circle", {
                                    className: "opacity-25",
                                    cx: "12",
                                    cy: "12",
                                    r: "10",
                                    stroke: "currentColor",
                                    strokeWidth: "4"
                                }, void 0, false, {
                                    fileName: "[project]/src/components/EmailCapture.tsx",
                                    lineNumber: 274,
                                    columnNumber: 15
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                                    className: "opacity-75",
                                    fill: "currentColor",
                                    d: "M4 12a8 8 0 018-8v4a4 4 0 00-4 4H4z"
                                }, void 0, false, {
                                    fileName: "[project]/src/components/EmailCapture.tsx",
                                    lineNumber: 282,
                                    columnNumber: 15
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/src/components/EmailCapture.tsx",
                            lineNumber: 268,
                            columnNumber: 13
                        }, this),
                        ec.submitting
                    ]
                }, void 0, true, {
                    fileName: "[project]/src/components/EmailCapture.tsx",
                    lineNumber: 267,
                    columnNumber: 11
                }, this) : ec.submit
            }, void 0, false, {
                fileName: "[project]/src/components/EmailCapture.tsx",
                lineNumber: 261,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/components/EmailCapture.tsx",
        lineNumber: 123,
        columnNumber: 5
    }, this);
}
}),
];

//# sourceMappingURL=src_12__3pz._.js.map