(globalThis["TURBOPACK"] || (globalThis["TURBOPACK"] = [])).push([typeof document === "object" ? document.currentScript : undefined,
"[project]/app/home-effects.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "HomeEffects",
    ()=>HomeEffects
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$2$2e$7_$40$babel$2b$core$40$7$2e$2_9573ee0d5b7f56f868b460ff149d1f33$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/next@16.2.7_@babel+core@7.2_9573ee0d5b7f56f868b460ff149d1f33/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var _s = __turbopack_context__.k.signature();
"use client";
;
function HomeEffects() {
    _s();
    const updateHeroParallax = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$2$2e$7_$40$babel$2b$core$40$7$2e$2_9573ee0d5b7f56f868b460ff149d1f33$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffectEvent"])({
        "HomeEffects.useEffectEvent[updateHeroParallax]": ()=>{
            const hero = document.querySelector("[data-hero]");
            if (!hero) {
                return;
            }
            const rect = hero.getBoundingClientRect();
            const viewportHeight = window.innerHeight || 1;
            const progress = Math.max(0, Math.min(1.2, 1 - rect.top / viewportHeight));
            const drift = Math.min(76, Math.max(-32, progress * 72));
            const copyOffset = drift * -0.22;
            const artOffset = drift * 0.38;
            const churroProgress = Math.max(0, Math.min(1, (viewportHeight - rect.top) / (viewportHeight + rect.height * 0.25)));
            hero.style.setProperty("--hero-drift", `${drift.toFixed(2)}px`);
            hero.style.setProperty("--hero-copy-offset", `${copyOffset.toFixed(2)}px`);
            hero.style.setProperty("--hero-art-offset", `${artOffset.toFixed(2)}px`);
            hero.style.setProperty("--hero-churro-progress", churroProgress.toFixed(3));
        }
    }["HomeEffects.useEffectEvent[updateHeroParallax]"]);
    const updateHeroPointer = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$2$2e$7_$40$babel$2b$core$40$7$2e$2_9573ee0d5b7f56f868b460ff149d1f33$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffectEvent"])({
        "HomeEffects.useEffectEvent[updateHeroPointer]": (event)=>{
            const hero = document.querySelector("[data-hero]");
            if (!hero) {
                return;
            }
            const rect = hero.getBoundingClientRect();
            const x = ((event.clientX - rect.left) / rect.width - 0.5) * 2;
            const y = ((event.clientY - rect.top) / rect.height - 0.5) * 2;
            hero.style.setProperty("--hero-mouse-x", `${Math.max(-1, Math.min(1, x)).toFixed(3)}`);
            hero.style.setProperty("--hero-mouse-y", `${Math.max(-1, Math.min(1, y)).toFixed(3)}`);
        }
    }["HomeEffects.useEffectEvent[updateHeroPointer]"]);
    const resetHeroPointer = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$2$2e$7_$40$babel$2b$core$40$7$2e$2_9573ee0d5b7f56f868b460ff149d1f33$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffectEvent"])({
        "HomeEffects.useEffectEvent[resetHeroPointer]": ()=>{
            const hero = document.querySelector("[data-hero]");
            if (!hero) {
                return;
            }
            hero.style.setProperty("--hero-mouse-x", "0");
            hero.style.setProperty("--hero-mouse-y", "0");
        }
    }["HomeEffects.useEffectEvent[resetHeroPointer]"]);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$2$2e$7_$40$babel$2b$core$40$7$2e$2_9573ee0d5b7f56f868b460ff149d1f33$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "HomeEffects.useEffect": ()=>{
            const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
            const pointerQuery = window.matchMedia("(hover: hover) and (pointer: fine)");
            const hero = document.querySelector("[data-hero]");
            const activateHeroIntro = {
                "HomeEffects.useEffect.activateHeroIntro": ()=>{
                    if (!hero) {
                        return;
                    }
                    window.requestAnimationFrame({
                        "HomeEffects.useEffect.activateHeroIntro": ()=>{
                            hero.dataset.heroLoaded = "true";
                        }
                    }["HomeEffects.useEffect.activateHeroIntro"]);
                }
            }["HomeEffects.useEffect.activateHeroIntro"];
            if (mediaQuery.matches) {
                if (hero) {
                    hero.dataset.heroLoaded = "true";
                }
                document.querySelectorAll("[data-reveal]").forEach({
                    "HomeEffects.useEffect": (element)=>{
                        element.dataset.revealVisible = "true";
                    }
                }["HomeEffects.useEffect"]);
                return;
            }
            const observer = new IntersectionObserver({
                "HomeEffects.useEffect": (entries)=>{
                    entries.forEach({
                        "HomeEffects.useEffect": (entry)=>{
                            if (entry.isIntersecting) {
                                entry.target.dataset.revealVisible = "true";
                                observer.unobserve(entry.target);
                            }
                        }
                    }["HomeEffects.useEffect"]);
                }
            }["HomeEffects.useEffect"], {
                threshold: 0.18,
                rootMargin: "0px 0px -10% 0px"
            });
            document.querySelectorAll("[data-reveal]").forEach({
                "HomeEffects.useEffect": (element)=>{
                    observer.observe(element);
                }
            }["HomeEffects.useEffect"]);
            let frame = 0;
            let pointerFrame = 0;
            let pointerEvent = null;
            const onScroll = {
                "HomeEffects.useEffect.onScroll": ()=>{
                    if (frame) {
                        return;
                    }
                    frame = window.requestAnimationFrame({
                        "HomeEffects.useEffect.onScroll": ()=>{
                            updateHeroParallax();
                            frame = 0;
                        }
                    }["HomeEffects.useEffect.onScroll"]);
                }
            }["HomeEffects.useEffect.onScroll"];
            const onPointerMove = {
                "HomeEffects.useEffect.onPointerMove": (event)=>{
                    if (!pointerQuery.matches) {
                        return;
                    }
                    pointerEvent = event;
                    if (pointerFrame) {
                        return;
                    }
                    pointerFrame = window.requestAnimationFrame({
                        "HomeEffects.useEffect.onPointerMove": ()=>{
                            if (pointerEvent) {
                                updateHeroPointer(pointerEvent);
                            }
                            pointerFrame = 0;
                        }
                    }["HomeEffects.useEffect.onPointerMove"]);
                }
            }["HomeEffects.useEffect.onPointerMove"];
            updateHeroParallax();
            activateHeroIntro();
            window.addEventListener("scroll", onScroll, {
                passive: true
            });
            window.addEventListener("resize", onScroll);
            if (hero && pointerQuery.matches) {
                hero.addEventListener("pointermove", onPointerMove);
                hero.addEventListener("pointerleave", resetHeroPointer);
            }
            return ({
                "HomeEffects.useEffect": ()=>{
                    observer.disconnect();
                    window.removeEventListener("scroll", onScroll);
                    window.removeEventListener("resize", onScroll);
                    if (hero && pointerQuery.matches) {
                        hero.removeEventListener("pointermove", onPointerMove);
                        hero.removeEventListener("pointerleave", resetHeroPointer);
                    }
                    if (frame) {
                        window.cancelAnimationFrame(frame);
                    }
                    if (pointerFrame) {
                        window.cancelAnimationFrame(pointerFrame);
                    }
                }
            })["HomeEffects.useEffect"];
        }
    }["HomeEffects.useEffect"], []);
    return null;
}
_s(HomeEffects, "RglAAhAWzA3BbC5vojXNrTSUCjs=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$2$2e$7_$40$babel$2b$core$40$7$2e$2_9573ee0d5b7f56f868b460ff149d1f33$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffectEvent"],
        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$2$2e$7_$40$babel$2b$core$40$7$2e$2_9573ee0d5b7f56f868b460ff149d1f33$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffectEvent"],
        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$2$2e$7_$40$babel$2b$core$40$7$2e$2_9573ee0d5b7f56f868b460ff149d1f33$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffectEvent"]
    ];
});
_c = HomeEffects;
var _c;
__turbopack_context__.k.register(_c, "HomeEffects");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
]);

//# sourceMappingURL=app_home-effects_tsx_0rn22zh._.js.map