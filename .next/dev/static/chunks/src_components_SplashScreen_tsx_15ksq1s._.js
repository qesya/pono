(globalThis["TURBOPACK"] || (globalThis["TURBOPACK"] = [])).push([typeof document === "object" ? document.currentScript : undefined,
"[project]/src/components/SplashScreen.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>SplashScreen
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature();
"use client";
;
function SplashScreen() {
    _s();
    const [phase, setPhase] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])("enter");
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "SplashScreen.useEffect": ()=>{
            // Small delay so CSS is ready, then trigger the pop
            const t1 = setTimeout({
                "SplashScreen.useEffect.t1": ()=>setPhase("idle")
            }["SplashScreen.useEffect.t1"], 80);
            // Start the wipe-clean animation
            const t2 = setTimeout({
                "SplashScreen.useEffect.t2": ()=>setPhase("wipe")
            }["SplashScreen.useEffect.t2"], 2800);
            // Unmount after wipe is complete
            const t3 = setTimeout({
                "SplashScreen.useEffect.t3": ()=>setPhase("done")
            }["SplashScreen.useEffect.t3"], 4000);
            return ({
                "SplashScreen.useEffect": ()=>{
                    clearTimeout(t1);
                    clearTimeout(t2);
                    clearTimeout(t3);
                }
            })["SplashScreen.useEffect"];
        }
    }["SplashScreen.useEffect"], []);
    if (phase === "done") return null;
    const isWiping = phase === "wipe";
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        "aria-hidden": "true",
        className: "fixed inset-0 z-50 overflow-hidden",
        style: {
            // The whole panel slides upward — the "cleaning" wipe motion
            transform: isWiping ? "translateY(-100%)" : "translateY(0)",
            transition: isWiping ? "transform 1100ms cubic-bezier(0.76, 0, 0.24, 1)" : "none"
        },
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "absolute inset-0 bg-brand"
            }, void 0, false, {
                fileName: "[project]/src/components/SplashScreen.tsx",
                lineNumber: 41,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "absolute inset-0",
                style: {
                    background: "radial-gradient(ellipse 60% 40% at 50% 40%, rgba(255,255,255,0.12) 0%, transparent 70%)"
                }
            }, void 0, false, {
                fileName: "[project]/src/components/SplashScreen.tsx",
                lineNumber: 44,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "absolute bottom-0 left-0 right-0",
                style: {
                    height: "3px",
                    background: "linear-gradient(90deg, transparent 0%, rgba(255,255,255,0.9) 20%, white 50%, rgba(255,255,255,0.9) 80%, transparent 100%)",
                    boxShadow: "0 0 16px 4px rgba(255,255,255,0.5)",
                    opacity: isWiping ? 1 : 0,
                    transition: "opacity 80ms"
                }
            }, void 0, false, {
                fileName: "[project]/src/components/SplashScreen.tsx",
                lineNumber: 53,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "absolute inset-0 flex flex-col items-center justify-center gap-4",
                style: {
                    opacity: isWiping ? 0 : 1,
                    transition: isWiping ? "opacity 150ms ease-in" : "none"
                },
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                        className: "select-none text-white font-display font-bold tracking-tight",
                        style: {
                            fontSize: "clamp(5rem, 18vw, 12rem)",
                            lineHeight: 1,
                            animation: phase !== "enter" ? "splash-pop 1s cubic-bezier(0.34, 1.56, 0.64, 1) both" : "none"
                        },
                        children: "PONO"
                    }, void 0, false, {
                        fileName: "[project]/src/components/SplashScreen.tsx",
                        lineNumber: 73,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                        className: "text-white/70 text-sm tracking-[0.25em] uppercase font-sans",
                        style: {
                            animation: phase !== "enter" ? "splash-fade 0.7s ease-out 0.9s both" : "none"
                        },
                        children: "Coming Soon"
                    }, void 0, false, {
                        fileName: "[project]/src/components/SplashScreen.tsx",
                        lineNumber: 88,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/SplashScreen.tsx",
                lineNumber: 66,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/components/SplashScreen.tsx",
        lineNumber: 29,
        columnNumber: 5
    }, this);
}
_s(SplashScreen, "Yi18fL4kTnZZg1TFB+16aUQ3Ur4=");
_c = SplashScreen;
var _c;
__turbopack_context__.k.register(_c, "SplashScreen");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
]);

//# sourceMappingURL=src_components_SplashScreen_tsx_15ksq1s._.js.map