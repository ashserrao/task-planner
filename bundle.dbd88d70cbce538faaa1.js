(() => {
  "use strict";
  var e,
    t,
    r,
    a,
    n,
    l = {
      3130: (e, t, r) => {
        var a = r(6540),
          n = r(5338),
          l = r(8664),
          o = r(937),
          s = r(4794);
        const i = (e, t, r) => {
            const a = [];
            for (let n = 0; n < 6; n++) {
              const l = (Math.PI / 180) * (60 * n);
              a.push(`${e + r * Math.cos(l)},${t + r * Math.sin(l)}`);
            }
            return a.join(" ");
          },
          c = (e) => {
            let {
              animated: t = !1,
              hexRadius: r = 34,
              viewWidth: n = 800,
              viewHeight: l = 500,
            } = e;
            const o = ((e, t, r) =>
                (0, a.useMemo)(() => {
                  const a = 1.5 * e,
                    n = e * Math.sqrt(3),
                    l = Math.ceil(t / a) + 2,
                    o = Math.ceil(r / n) + 2,
                    s = t / 2,
                    c = r / 2,
                    d = Math.hypot(s, c),
                    m = [];
                  for (let t = -1; t < l; t++)
                    for (let r = -1; r < o; r++) {
                      const l = t * a,
                        o = r * n + (t % 2 != 0 ? n / 2 : 0),
                        u = Math.hypot(l - s, o - c);
                      m.push({
                        key: `${t}-${r}`,
                        points: i(l, o, e - 2),
                        delay: (u / d) * 1.6,
                      });
                    }
                  return m;
                }, [e, t, r]))(r, n, l),
              s = (0.6 * Math.min(n, l)) / Math.max(1e3, 714),
              c = (n - 1e3 * s) / 2,
              d = (l - 714 * s) / 2;
            return a.createElement(
              "div",
              { className: "absolute inset-0 z-0 pointer-events-none" },
              a.createElement(
                "svg",
                {
                  className: "w-full h-full",
                  viewBox: `0 0 ${n} ${l}`,
                  preserveAspectRatio: "xMidYMid slice",
                },
                o.map((e) => {
                  let { key: r, points: n, delay: l } = e;
                  return t
                    ? a.createElement("polygon", {
                        key: r,
                        points: n,
                        fill: "#8cfcfb",
                        fillOpacity: 0.12,
                        stroke: "#67C7EB",
                        strokeWidth: 1,
                        className: "hive-cell",
                        style: { animationDelay: `${l}s` },
                      })
                    : a.createElement("polygon", {
                        key: r,
                        points: n,
                        fill: "none",
                        stroke: "#67C7EB",
                        strokeOpacity: 0.08,
                        strokeWidth: 1,
                      });
                }),
                a.createElement(
                  "g",
                  { transform: `translate(${c}, ${d}) scale(${s})` },
                  a.createElement("path", {
                    d: "M 502.728 95 L 501.955 95 494.688 110.250 L 487.422 125.500 469.961 162.730 L 452.500 199.959 451.250 199.511 L 450 199.063 450 200.531 L 450 202 336.500 202 L 223 202 223.016 203.250 L 223.033 204.500 225.266 208.160 L 227.500 211.821 230.446 216.660 L 233.391 221.500 241.488 234 L 249.584 246.500 255.017 255.500 L 260.449 264.500 264.043 269.500 L 267.637 274.500 268.250 276 L 268.864 277.500 274.682 286.734 L 280.500 295.969 287.500 307.077 L 294.500 318.185 298.741 324.343 L 302.981 330.500 304.336 333.500 L 305.690 336.500 307.345 337.872 L 309 339.245 309 340.170 L 309 341.096 312.500 346.567 L 316 352.039 316 352.677 L 316 353.315 319.900 358.408 L 323.800 363.500 325.870 367.227 L 327.940 370.954 332.138 377.727 L 336.336 384.500 338.074 386.500 L 339.812 388.500 342.656 393.217 L 345.500 397.933 350.872 406.539 L 356.244 415.145 355.726 418.822 L 355.209 422.500 351.604 430.135 L 348 437.769 348 438.378 L 348 438.988 343.500 448.554 L 339 458.120 339 458.490 L 339 458.860 335.912 465.680 L 332.825 472.500 328.856 481 L 324.888 489.500 323.444 492.154 L 322 494.809 322 496.266 L 322 497.723 317.926 506.612 L 313.852 515.500 312.471 518.500 L 311.090 521.500 304.105 538 L 297.119 554.500 285.500 581 L 273.881 607.500 273.239 608.997 L 272.596 610.495 275.048 608.923 L 277.500 607.351 317.155 581.570 L 356.810 555.790 376.550 513.895 L 396.290 472 397.569 472 L 398.848 472 401.010 474.750 L 403.171 477.500 410.836 489.858 L 418.500 502.215 423.500 510.247 L 428.500 518.279 430.222 520.890 L 431.944 523.500 433.982 527 L 436.021 530.500 437.260 532.448 L 438.500 534.395 442.750 540.640 L 447 546.885 447 547.777 L 447 548.668 450.769 554.084 L 454.538 559.500 461.769 571.295 L 469 583.089 469 583.650 L 469 584.211 471.456 587.130 L 473.912 590.049 479.706 599.668 L 485.500 609.287 487.032 611.805 L 488.564 614.323 490.311 615.411 L 492.057 616.500 492.778 615.427 L 493.500 614.354 532.590 560.427 L 571.679 506.500 630.664 425 L 689.650 343.500 738.483 276 L 787.316 208.500 789.859 205.142 L 792.403 201.783 667.644 202.313 L 542.886 202.843 542.015 200.672 L 541.145 198.500 536.029 184 L 530.913 169.500 517.207 132.250 L 503.500 95.001 502.728 95 M 499.250 240.673 L 498.500 240.227 461.192 324.864 L 423.885 409.500 423.272 410.914 L 422.660 412.328 423.737 411.663 L 424.813 410.997 424.343 412.797 L 423.872 414.596 456.532 466.548 L 489.192 518.500 489.913 519.267 L 490.634 520.034 505.554 500.767 L 520.473 481.500 550.124 443.304 L 579.774 405.108 579.205 404.538 L 578.635 403.969 512.084 404.650 L 445.532 405.332 451.016 399.303 L 456.500 393.274 474.998 373.743 L 493.496 354.212 512.498 353.554 L 531.500 352.896 534.259 352.367 L 537.017 351.837 536.509 351.014 L 536 350.192 518 297.945 L 500 245.699 500 243.408 L 500 241.118 499.250 240.673 M 615.598 265 L 565 265 565 265.935 L 565 266.870 566.105 269.685 L 567.210 272.500 582.658 317.500 L 598.105 362.500 598.950 363.347 L 599.794 364.194 630.938 317.847 L 662.082 271.500 664.139 268.250 L 666.196 265 615.598 265 M 377.917 266.500 L 332.833 266.500 332.531 266.802 L 332.229 267.104 351.227 297.802 L 370.225 328.500 377.255 339.871 L 384.285 351.241 385.142 349.711 L 385.998 348.180 399.386 318.840 L 412.773 289.500 417.886 278.611 L 423 267.721 423 267.111 L 423 266.500 377.917 266.500 Z",
                    fill: "none",
                    stroke: "#67C7EB",
                    strokeOpacity: t ? 0.55 : 0.35,
                    strokeWidth: 6,
                    strokeLinejoin: "round",
                  }),
                ),
              ),
            );
          };
        var d = r(4571),
          m = r(828),
          u = r(2340),
          f = r(5551),
          p = r(4929),
          g = r(7870),
          b = r(697),
          h = r(9095),
          x = r(4164),
          y = r(856);
        function E() {
          for (var e = arguments.length, t = new Array(e), r = 0; r < e; r++)
            t[r] = arguments[r];
          return (0, y.QP)((0, x.$)(t));
        }
        function v() {
          return (
            (v = Object.assign
              ? Object.assign.bind()
              : function (e) {
                  for (var t = 1; t < arguments.length; t++) {
                    var r = arguments[t];
                    for (var a in r)
                      ({}).hasOwnProperty.call(r, a) && (e[a] = r[a]);
                  }
                  return e;
                }),
            v.apply(null, arguments)
          );
        }
        const N = {
            default: "bg-primary text-primary-foreground hover:bg-primary/90",
            secondary:
              "bg-secondary text-secondary-foreground hover:bg-secondary/80",
            outline: "border border-border bg-transparent hover:bg-secondary",
            ghost: "bg-transparent hover:bg-secondary/60",
            destructive: "bg-destructive text-white hover:bg-destructive/90",
          },
          w = {
            default: "h-10 px-4 py-2",
            sm: "h-8 px-3 text-xs",
            lg: "h-11 px-6",
            icon: "h-8 w-8 p-0",
          },
          k = (0, a.forwardRef)(function (e, t) {
            let {
              className: r,
              type: n = "button",
              variant: l = "default",
              size: o = "default",
              ...s
            } = e;
            return a.createElement(
              "button",
              v(
                {
                  ref: t,
                  type: n,
                  className: E(
                    "inline-flex items-center justify-center gap-2 rounded-lg text-sm font-semibold",
                    "transition-transform duration-200",
                    "disabled:cursor-not-allowed disabled:opacity-60",
                    "focus:outline-none focus-visible:ring-2 focus-visible:ring-accent/40",
                    N[l] || N.default,
                    w[o] || w.default,
                    r,
                  ),
                },
                s,
              ),
            );
          }),
          C = Array.from({ length: 24 }, (e, t) => t),
          S = Array.from({ length: 96 }, (e, t) => t / 4),
          A = S.map((e, t) => ({ time: e, index: t }));
        function M(e) {
          const t = Math.max(0, Math.round(4 * Number(e.startHour || 0))),
            r = Math.max(0.25, Number(e.duration) || 1);
          return [t, Math.min(A.length, t + Math.max(1, Math.ceil(4 * r)))];
        }
        function T(e) {
          const [t, r] = M(e);
          return [t / 4, Math.min(r / 4, C.length)];
        }
        function L(e, t) {
          if (e.date && t.date && e.date !== t.date) return !1;
          const [r, a] = T(e),
            [n, l] = T(t);
          return r < l && n < a;
        }
        function D(e) {
          const t = ((Math.round(60 * Number(e)) % 1440) + 1440) % 1440,
            r = Math.floor(t / 60),
            a = r >= 12 ? "PM" : "AM";
          return `${r % 12 == 0 ? 12 : r % 12}:${String(t % 60).padStart(2, "0")} ${a}`;
        }
        const O = [
            {
              id: "work",
              name: "Work",
              label: "Work",
              color: "text-sky-300",
              bgColor: "bg-sky-500/20",
              solidBgColor: "bg-sky-500",
            },
            {
              id: "personal",
              name: "Personal",
              label: "Personal",
              color: "text-emerald-300",
              bgColor: "bg-emerald-500/20",
              solidBgColor: "bg-emerald-500",
            },
            {
              id: "learning",
              name: "Learning",
              label: "Learning",
              color: "text-lime-300",
              bgColor: "bg-lime-500/20",
              solidBgColor: "bg-lime-500",
            },
            {
              id: "entertainment",
              name: "Entertainment",
              label: "Entertainment",
              color: "text-fuchsia-300",
              bgColor: "bg-fuchsia-500/20",
              solidBgColor: "bg-fuchsia-500",
            },
            {
              id: "ashtro",
              name: "Ashtro",
              label: "Ashtro",
              color: "text-rose-300",
              bgColor: "bg-rose-500/20",
              solidBgColor: "bg-rose-500",
            },
            {
              id: "health",
              name: "health",
              label: "health",
              color: "text-orange-300",
              bgColor: "bg-orange-500/20",
              solidBgColor: "bg-orange-500",
            },
            {
              id: "other",
              name: "Other",
              label: "Other",
              color: "text-slate-300",
              bgColor: "bg-slate-500/20",
              solidBgColor: "bg-slate-500",
            },
          ],
          j = O,
          P = O[O.length - 1];
        function H(e) {
          if (!e) return P;
          const t = String(e).trim().toLowerCase(),
            r = O.find((e) => e.id === t);
          if (r) return r;
          const a = t.charAt(0).toUpperCase() + t.slice(1);
          return {
            ...P,
            id: t,
            name: a,
            label: a,
            solidBgColor: "bg-slate-500",
          };
        }
        const _ = {
          low: {
            label: "Low",
            color: "text-slate-300",
            bgColor: "bg-slate-500/20",
          },
          medium: {
            label: "Medium",
            color: "text-amber-300",
            bgColor: "bg-amber-500/20",
          },
          high: {
            label: "High",
            color: "text-rose-300",
            bgColor: "bg-rose-500/20",
          },
        };
        function B(e) {
          if (!e) return "";
          const t = String(e).trim();
          return t ? t.charAt(0).toUpperCase() + t.slice(1).toLowerCase() : "";
        }
        function z(e) {
          return "boolean" == typeof e
            ? e
            : "true" ===
                String(e ?? "")
                  .trim()
                  .toLowerCase();
        }
        function $(e) {
          return "" !== e && null != e && !isNaN(Number(e));
        }
        function I(e) {
          if (!e || "object" != typeof e) return null;
          const t =
            !$(e["ticket id"]) &&
            !e["Task title"] &&
            (r = e["Task description"]) &&
            !isNaN(new Date(r).getTime()) &&
            $(e["task date time"]);
          var r;
          const a = t
              ? {
                  "ticket id": void 0,
                  "Task title": e["ticket id"],
                  "Task description": e["Task title"],
                  "task date time": e["Task description"],
                  "task duration": e["task date time"],
                  "task priority": e["task duration"],
                  "task category": e["task priority"],
                  "task status": e["task category"],
                  "log time": e["ticket type"],
                  "user name": e["task status"],
                  "user type": e["user name"],
                  "ticket type": "task",
                }
              : e,
            n = a["task date time"] || a.taskDateTime || a.dateTime,
            l = n ? new Date(n) : new Date(),
            o = !isNaN(l.getTime()),
            s = a["ticket id"] ?? a.ticket_id ?? a.ticketId,
            i = $(s) ? Number(s) : void 0,
            c = e.rowNumber ?? e.rowNumber;
          return {
            id:
              null != i && "" !== i
                ? i
                : t
                  ? `legacy-${c}`
                  : (c ?? crypto.randomUUID()),
            ticketId: null != i && "" !== i ? i : void 0,
            rowNumber: c,
            ticketType: (a["ticket type"] || a.ticketType || "task")
              .toString()
              .trim()
              .toLowerCase(),
            userName: (a["user name"] || a.userName || "").toString().trim(),
            userType: (a["user type"] || a.userType || "").toString().trim(),
            logTime: (a["log time"] || a.logTime || "").toString().trim(),
            date: o
              ? (0, d.GP)(l, "yyyy-MM-dd")
              : (0, d.GP)(new Date(), "yyyy-MM-dd"),
            startHour: o ? l.getHours() + l.getMinutes() / 60 : 0,
            name: (
              a["Task title"] ||
              a["task title"] ||
              a.name ||
              a.title ||
              "Untitled task"
            )
              .toString()
              .trim(),
            description: (
              a["Task description"] ||
              a["task description"] ||
              a.description ||
              ""
            )
              .toString()
              .trim(),
            duration: Math.max(
              0.25,
              Number(a["task duration"] ?? a.duration) || 1,
            ),
            priority: (a["task priority"] || a.priority || "medium")
              .toString()
              .trim()
              .toLowerCase(),
            category: (a["task category"] || a.category || "other")
              .toString()
              .trim()
              .toLowerCase(),
            status: (a["task status"] || a.status || "pending")
              .toString()
              .trim()
              .toLowerCase(),
            notes: (a["task notes"] || a.notes || a.notes || "")
              .toString()
              .trim(),
            recurrence: (e.recurrence || "").toString().trim().toLowerCase(),
            recurrenceId: (e["recurrence id"] || "").toString().trim(),
            calendarSync: z(e["sync calendar"]),
            reminderMinutes: $(e["reminder minutes"])
              ? Number(e["reminder minutes"])
              : 30,
            calendarEventId: (e["calendar event id"] || "").toString().trim(),
          };
        }
        function R(e) {
          if (!e || "object" != typeof e) return {};
          let t;
          if (e.date) {
            const [r, a, n] = String(e.date).split("-").map(Number);
            t = new Date(
              r,
              (a || 1) - 1,
              n || 1,
              Math.floor((Number(e.startHour) || 0) % 24),
              Math.round(((((Number(e.startHour) || 0) % 1) + 1) % 1) * 60),
              0,
              0,
            );
          } else t = new Date();
          const r = {
            "Task title": (e.name || e.title || "Untitled task")
              .toString()
              .trim(),
            "Task description": (e.description || "").toString().trim(),
            "task notes": (e.notes || "").toString().trim(),
            "task date time": isNaN(t.getTime())
              ? new Date().toISOString()
              : t.toISOString(),
            "task duration": Math.max(0.25, Number(e.duration) || 1),
            "task priority": B(e.priority || "medium"),
            "task category": B(e.category || "other"),
            "ticket type": (e.ticketType || "task")
              .toString()
              .trim()
              .toLowerCase(),
            "task status": B(e.status || "pending"),
            "user name": (e.userName || "ashserrao@ashtro.dev")
              .toString()
              .trim(),
            "user type": (e.userType || "admin").toString().trim(),
            "log time": e.logTime || new Date().toISOString(),
            recurrence: (e.recurrenceId && e.recurrence) || "",
            "recurrence id": e.recurrenceId || "",
            "sync calendar": Boolean(e.calendarSync),
            "reminder minutes": $(e.reminderMinutes)
              ? Number(e.reminderMinutes)
              : 30,
          };
          return (
            void 0 !== e.ticketId && null !== e.ticketId
              ? (r["ticket id"] = e.ticketId)
              : void 0 !== e["ticket id"] &&
                null !== e["ticket id"] &&
                (r["ticket id"] = e["ticket id"]),
            void 0 !== e.rowNumber &&
              null !== e.rowNumber &&
              (r.rowNumber = e.rowNumber),
            r
          );
        }
        const F =
          "https://script.google.com/macros/s/AKfycbyQ_Ns-zJsfuGUTmWQIup6cewMKU5f-LMC2R-fDPHBFVKc1UDoiraJj7gQp_QEIDZo/exec";
        async function U(e) {
          let t =
            arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          const r = await fetch(F, {
            method: "POST",
            headers: { "Content-Type": "text/plain;charset=utf-8" },
            body: JSON.stringify({ action: e, ...t }),
          });
          if (!r.ok) throw new Error(`API POST "${e}" failed: ${r.status}`);
          const a = await r.json();
          if ("error" === a?.result)
            throw new Error(a.message || `API POST "${e}" failed`);
          return a;
        }
        var G = r(3999),
          W = r(1897),
          q = r(4883);
        const J = [
            { value: "none", label: "Does not repeat" },
            { value: "daily", label: "Daily" },
            { value: "weekly", label: "Weekly" },
            { value: "monthly", label: "Monthly" },
          ],
          Z = 120,
          V = { daily: G.f, weekly: W.J, monthly: q.P },
          K = { daily: 13, weekly: 7, monthly: 5 };
        function Y(e) {
          return Boolean(V[e]);
        }
        function Q(e) {
          return J.find((t) => t.value === e)?.label || "";
        }
        function X(e, t) {
          const r = V[t];
          return r && e
            ? (0, d.GP)(r((0, p.H)(e), K[t]), "yyyy-MM-dd")
            : e || "";
        }
        function ee(e, t, r) {
          const a = V[t];
          if (!a || !e) return e ? [e] : [];
          const n = (0, p.H)(e),
            l = (0, p.H)(r || e),
            o = [];
          for (let e = 0; e <= Z; e++) {
            const t = a(n, e);
            if (t > l) break;
            o.push((0, d.GP)(t, "yyyy-MM-dd"));
          }
          return o;
        }
        const te = {
            success: 4e3,
            info: 5e3,
            warning: 6e3,
            error: 8e3,
            loading: 1 / 0,
          },
          re = "taskplanner.notifications.prefs",
          ae = { popups: !0 };
        function ne(e, t) {
          try {
            return JSON.parse(localStorage.getItem(e) || "null") ?? t;
          } catch {
            return t;
          }
        }
        function le(e, t) {
          try {
            localStorage.setItem(e, JSON.stringify(t));
          } catch {}
        }
        function oe() {
          try {
            return crypto.randomUUID();
          } catch {
            return `${Date.now().toString(36)}-${Math.random().toString(36).slice(2)}`;
          }
        }
        let se = [],
          ie = [],
          ce = null,
          de = { ...ae, ...ne(re, {}) },
          me = { toasts: se, inbox: ie, prefs: de };
        const ue = new Set(),
          fe = new Map();
        function pe() {
          ((me = { toasts: se, inbox: ie, prefs: de }), ue.forEach((e) => e()));
        }
        function ge(e) {
          return (ue.add(e), () => ue.delete(e));
        }
        function be() {
          return me;
        }
        function he(e, t) {
          let r =
            arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
          const {
            id: a = oe(),
            description: n,
            duration: l = te[e] ?? te.info,
            action: o,
            save: s = !1,
            href: i,
          } = r;
          s && Ne({ type: e, title: t, description: n, href: i });
          const c = se.find((e) => e.id === a);
          if (!de.popups && "error" !== e) return (c && xe(a), a);
          const d = {
            id: a,
            type: e,
            title: t,
            description: n,
            duration: l,
            action: o,
            open: !0,
            version: (c?.version ?? 0) + 1,
          };
          if (c)
            (clearTimeout(fe.get(a)),
              fe.delete(a),
              (se = se.map((e) => (e.id === a ? d : e))));
          else {
            se = [...se, d];
            const e = se.filter((e) => e.open);
            e.slice(0, Math.max(0, e.length - 4)).forEach((e) =>
              xe(e.id, { silent: !0 }),
            );
          }
          return (pe(), a);
        }
        function xe(e) {
          let { silent: t = !1 } =
            arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          const r = se.filter((t) => t.open && (null == e || t.id === e));
          if (0 === r.length) return;
          const a = new Set(r.map((e) => e.id));
          ((se = se.map((e) => (a.has(e.id) ? { ...e, open: !1 } : e))),
            a.forEach((e) => {
              (clearTimeout(fe.get(e)),
                fe.set(
                  e,
                  setTimeout(() => {
                    (fe.delete(e),
                      (se = se.filter((t) => t.id !== e || t.open)),
                      pe());
                  }, 200),
                ));
            }),
            t || pe());
        }
        function ye(e, t) {
          return "function" == typeof e ? e(t) : e;
        }
        function Ee() {
          ce && le(ce, ie);
        }
        function ve(e) {
          ((ie = e), Ee(), pe());
        }
        function Ne(e) {
          let { type: t = "info", title: r, description: a, href: n } = e;
          const l = {
            id: oe(),
            type: "loading" === t ? "info" : t,
            title: String(r),
            description: null == a ? void 0 : String(a),
            href: n,
            read: !1,
            createdAt: Date.now(),
          };
          return (ve([l, ...ie].slice(0, 50)), l.id);
        }
        function we(e) {
          let t =
            !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
          ve(ie.map((r) => (r.id === e ? { ...r, read: t } : r)));
        }
        function ke() {
          ie.every((e) => e.read) ||
            ve(ie.map((e) => (e.read ? e : { ...e, read: !0 })));
        }
        function Ce(e) {
          ve(ie.filter((t) => t.id !== e));
        }
        function Se() {
          ve([]);
        }
        function Ae(e) {
          ve(e);
        }
        function Me(e) {
          ((de = { ...de, ...e }),
            le(re, de),
            de.popups ||
              se.filter((e) => "error" !== e.type).forEach((e) => xe(e.id)),
            pe());
        }
        "undefined" != typeof window &&
          window.addEventListener("storage", (e) => {
            ce && e.key === ce
              ? ((ie = ne(ce, [])), pe())
              : e.key === re && ((de = { ...ae, ...ne(re, {}) }), pe());
          });
        const Te = Object.assign((e, t) => he("info", e, t), {
          success: (e, t) => he("success", e, t),
          error: (e, t) => he("error", e, t),
          warning: (e, t) => he("warning", e, t),
          info: (e, t) => he("info", e, t),
          loading: (e, t) => he("loading", e, t),
          promise: function (e) {
            let t =
                arguments.length > 1 && void 0 !== arguments[1]
                  ? arguments[1]
                  : {},
              r =
                arguments.length > 2 && void 0 !== arguments[2]
                  ? arguments[2]
                  : {};
            const a = he("loading", t.loading ?? "Working…", r),
              { save: n, href: l } = r,
              o = Promise.resolve("function" == typeof e ? e() : e);
            return (
              o.then(
                (e) => {
                  he("success", ye(t.success ?? "Done", e), {
                    id: a,
                    save: n,
                    href: l,
                  });
                },
                (e) => {
                  he(
                    "error",
                    ye(t.error ?? (e?.message || "Something went wrong"), e),
                    { id: a, save: n, href: l },
                  );
                },
              ),
              o
            );
          },
          dismiss: (e) => xe(e),
        });
        function Le() {
          return (0, a.useSyncExternalStore)(ge, be, be);
        }
        const De = JSON.parse(
            '[{"dayOffset":-6,"startHour":9,"duration":2,"name":"Sprint planning","description":"Plan the next two-week sprint with the team.","category":"work","priority":"high","status":"completed","notes":"Carry over the two unfinished stories from last sprint."},{"dayOffset":-6,"startHour":18.5,"duration":1,"name":"Evening run","description":"5 km easy pace around the park.","category":"health","priority":"medium","status":"completed"},{"dayOffset":-5,"startHour":10,"duration":1.5,"name":"Read: Clean Architecture ch. 4","description":"Take notes on component cohesion.","category":"learning","priority":"medium","status":"completed"},{"dayOffset":-5,"startHour":20,"duration":2,"name":"Movie night","description":"Watch Interstellar.","category":"entertainment","priority":"low","status":"completed"},{"dayOffset":-4,"startHour":11,"duration":3,"name":"Ashtro landing page","description":"Build the hero section and pricing grid.","category":"ashtro","priority":"high","status":"completed"},{"dayOffset":-3,"startHour":9.5,"duration":1,"name":"Code review backlog","description":"Review open pull requests.","category":"work","priority":"medium","status":"completed"},{"dayOffset":-3,"startHour":17,"duration":1,"name":"Grocery shopping","description":"Vegetables, fruit, coffee beans.","category":"personal","priority":"low","status":"completed"},{"dayOffset":-2,"startHour":14,"duration":2,"name":"TypeScript generics course","description":"Finish module 3 exercises.","category":"learning","priority":"medium","status":"ongoing"},{"dayOffset":-1,"startHour":8,"duration":0.5,"name":"Morning stretch","description":"Mobility routine.","category":"health","priority":"low","status":"completed"},{"dayOffset":-1,"startHour":15,"duration":2.5,"name":"Ashtro auth flow","description":"Wire up the login and sign-up screens.","category":"ashtro","priority":"high","status":"ongoing"},{"dayOffset":0,"startHour":9,"duration":0.5,"name":"Daily stand-up","description":"Share progress and blockers.","category":"work","priority":"medium","status":"completed"},{"dayOffset":0,"startHour":10,"duration":2,"name":"Fix timeline drag bug","description":"Tasks snap to the wrong slot after a drag.","category":"work","priority":"high","status":"ongoing","notes":"Repro: drag a 30-min task onto the 12:45 slot. Check the slot index rounding in timeline.jsx."},{"dayOffset":0,"startHour":13,"duration":1,"name":"Lunch with Sam","description":"Catch up at the new cafe.","category":"personal","priority":"low","status":"pending","notes":"Bring back the book I borrowed."},{"dayOffset":0,"startHour":16,"duration":1.5,"name":"React Router 7 docs","description":"Read about data routers and loaders.","category":"learning","priority":"medium","status":"pending","notes":"Compare loaders with the current useEffect fetching."},{"dayOffset":0,"startHour":19,"duration":1,"name":"Gym: upper body","description":"Push day.","category":"health","priority":"medium","status":"pending"},{"dayOffset":1,"startHour":9,"duration":1,"name":"Write release notes","description":"Summarise the changes for v2.1.","category":"work","priority":"medium","status":"pending"},{"dayOffset":1,"startHour":14,"duration":3,"name":"Ashtro dashboard widgets","description":"Stat cards and productivity chart.","category":"ashtro","priority":"high","status":"pending","notes":"Use the mockups in Insfireup/ as reference."},{"dayOffset":1,"startHour":21,"duration":1.5,"name":"Game night","description":"Online co-op with friends.","category":"entertainment","priority":"low","status":"pending"},{"dayOffset":2,"startHour":11,"duration":1,"name":"Dentist appointment","description":"Routine check-up.","category":"personal","priority":"high","status":"pending"},{"dayOffset":3,"startHour":10,"duration":2,"name":"Client demo prep","description":"Prepare the slides and a demo script.","category":"work","priority":"high","status":"pending","notes":"Rehearse once with the team the day before."},{"dayOffset":4,"startHour":9,"duration":4,"name":"Weekend hackathon","description":"Build a habit-tracker prototype.","category":"learning","priority":"medium","status":"pending"},{"dayOffset":5,"startHour":12,"duration":2,"name":"Family lunch","description":"Sunday lunch at home.","category":"personal","priority":"medium","status":"pending"},{"dayOffset":6,"startHour":15,"duration":1,"name":"Plan next week","description":"Review goals and block out focus time.","category":"other","priority":"medium","status":"pending"}]',
          ),
          Oe = "taskplanner:demo-tasks";
        const je = (0, a.createContext)(null),
          Pe = "taskplanner.auth.session",
          He = "taskplanner.auth.users",
          _e = "admin",
          Be = {
            username: "demo",
            email: "demo@ashtro.dev",
            password: "Demo@123",
            firstName: "Demo",
            lastName: "User",
          },
          ze = {
            username: "ash",
            email: "ash@ashtro.dev",
            passwordHash:
              "c51151c955a1874587796867a097c2b7d7e4ccb155507a25a3fadeafac365ad5",
            firstName: "Ash",
            lastName: "Serrao",
          };
        async function $e(e) {
          const t = new TextEncoder().encode(e),
            r = await crypto.subtle.digest("SHA-256", t);
          return Array.from(new Uint8Array(r))
            .map((e) => e.toString(16).padStart(2, "0"))
            .join("");
        }
        function Ie(e) {
          if (!e) return null;
          const t = e.email?.toLowerCase() === ze.email ? _e : "demo";
          return { ...e, role: t };
        }
        function Re() {
          try {
            const e = JSON.parse(localStorage.getItem(He) || "[]");
            return [ze, Be, ...e];
          } catch {
            return [ze, Be];
          }
        }
        function Fe() {
          try {
            return Ie(JSON.parse(localStorage.getItem(Pe) || "null"));
          } catch {
            return null;
          }
        }
        function Ue(e) {
          let { children: t } = e;
          const [r, n] = (0, a.useState)(Fe);
          (0, a.useEffect)(() => {
            r
              ? localStorage.setItem(Pe, JSON.stringify(r))
              : localStorage.removeItem(Pe);
          }, [r]);
          const l = (0, a.useCallback)(async (e, t) => {
              const r = e?.trim().toLowerCase(),
                a = Re().filter(
                  (e) =>
                    e.username?.toLowerCase() === r ||
                    e.email?.toLowerCase() === r,
                );
              let l = null;
              for (const e of a)
                if (
                  e.passwordHash
                    ? (await $e(t ?? "")) === e.passwordHash
                    : e.password === t
                ) {
                  l = e;
                  break;
                }
              if (!l)
                return {
                  success: !1,
                  error: "Invalid username/email or password.",
                };
              const { password: o, passwordHash: s, ...i } = l;
              return (n(Ie(i)), { success: !0 });
            }, []),
            o = (0, a.useCallback)((e) => {
              const t = e.email?.trim().toLowerCase();
              if (Re().some((e) => e.email?.toLowerCase() === t))
                return {
                  success: !1,
                  error: "An account with that email already exists.",
                };
              const { role: r, ...a } = e,
                l = { ...a, username: t, email: t },
                o = JSON.parse(localStorage.getItem(He) || "[]");
              (o.push(l), localStorage.setItem(He, JSON.stringify(o)));
              const { password: s, ...i } = l;
              return (n(Ie(i)), { success: !0 });
            }, []),
            s = (0, a.useCallback)(() => {
              n(null);
            }, []),
            i = (0, a.useMemo)(
              () => ({
                user: r,
                isAuthenticated: Boolean(r),
                isAdmin: r?.role === _e,
                isDemo: Boolean(r) && r.role !== _e,
                login: l,
                signup: o,
                logout: s,
              }),
              [r, l, o, s],
            );
          return a.createElement(je.Provider, { value: i }, t);
        }
        function Ge() {
          const e = (0, a.useContext)(je);
          if (!e)
            throw new Error("useAuth must be used within an AuthProvider");
          return e;
        }
        const We = "taskplanner:tasks",
          qe = [],
          Je = (0, a.createContext)(null);
        function Ze(e) {
          return "admin" === e
            ? (function () {
                try {
                  const e = window.localStorage.getItem(We);
                  return e ? JSON.parse(e) : [];
                } catch {
                  return [];
                }
              })()
            : "demo" === e
              ? (function () {
                  try {
                    const e = JSON.parse(sessionStorage.getItem(Oe) || "null");
                    if (Array.isArray(e)) return e;
                  } catch {}
                  return (function () {
                    const e = new Date();
                    return De.map((t, r) => {
                      let { dayOffset: a = 0, ...n } = t;
                      return {
                        id: `demo-${r + 1}`,
                        ticketType: "task",
                        userName: "demo@ashtro.dev",
                        userType: "demo",
                        logTime: e.toISOString(),
                        notes: "",
                        ...n,
                        date: (0, d.GP)((0, G.f)(e, a), "yyyy-MM-dd"),
                        calendarSync: !1,
                        reminderMinutes: 30,
                      };
                    });
                  })();
                })()
              : [];
        }
        function Ve(e) {
          let { children: t } = e;
          const { user: r, isAdmin: n } = Ge(),
            l = r ? (n ? "admin" : "demo") : "none",
            [o, s] = (0, a.useState)(() => ({ mode: l, tasks: Ze(l) })),
            i = o.mode === l ? o.tasks : qe,
            [c, d] = (0, a.useState)(() => new Date()),
            m = (0, a.useCallback)((e, t) => {
              s((r) =>
                r.mode !== e
                  ? r
                  : {
                      mode: r.mode,
                      tasks: "function" == typeof t ? t(r.tasks) : t,
                    },
              );
            }, []),
            u = (0, a.useCallback)((e) => {
              e?.calendarError &&
                Te.error(`Google Calendar sync failed: ${e.calendarError}`, {
                  save: !0,
                });
            }, []),
            f = (0, a.useCallback)(
              async function () {
                let { quiet: e = !1 } =
                  arguments.length > 0 && void 0 !== arguments[0]
                    ? arguments[0]
                    : {};
                if ("admin" !== l) return i;
                try {
                  const t = await (async function () {
                    const e = await (async function (e) {
                      const t = new URLSearchParams({
                          action: e,
                          ...(arguments.length > 1 && void 0 !== arguments[1]
                            ? arguments[1]
                            : {}),
                        }),
                        r = await fetch(`${F}?${t.toString()}`);
                      if (!r.ok)
                        throw new Error(`API GET "${e}" failed: ${r.status}`);
                      return r.json();
                    })("list");
                    if (!Array.isArray(e))
                      throw new Error(
                        "Unexpected response shape from timeline sheet",
                      );
                    return e.map(I);
                  })();
                  if (Array.isArray(t)) {
                    const r = t.filter(Boolean);
                    return (
                      m("admin", r),
                      e ||
                        Te.success(
                          `Loaded ${r.length} task${1 === r.length ? "" : "s"} from the timeline.`,
                        ),
                      r
                    );
                  }
                } catch (e) {
                  (console.warn(
                    "Timeline sheet unavailable, using cached tasks:",
                    e,
                  ),
                    Te.error(
                      e.message || "The timeline API could not be reached.",
                      { save: !0 },
                    ));
                }
              },
              [l, i, m],
            );
          ((0, a.useEffect)(() => {
            if (
              (s((e) => (e.mode === l ? e : { mode: l, tasks: Ze(l) })),
              "none" === l)
            ) {
              !(function () {
                try {
                  sessionStorage.removeItem(Oe);
                } catch {}
              })();
              try {
                window.localStorage.removeItem(We);
              } catch {}
            }
            "demo" === l &&
              Te.info("You're using demo data", {
                description:
                  "Changes stay in this tab and are discarded when you sign out.",
              });
          }, [l]),
            (0, a.useEffect)(() => {
              "admin" === l && f();
            }, [l]),
            (0, a.useEffect)(() => {
              if ("admin" === o.mode)
                try {
                  window.localStorage.setItem(We, JSON.stringify(o.tasks));
                } catch {}
              else
                "demo" === o.mode &&
                  (function (e) {
                    try {
                      sessionStorage.setItem(Oe, JSON.stringify(e));
                    } catch {}
                  })(o.tasks);
            }, [o]));
          const p = (0, a.useCallback)(
              (e) =>
                i
                  .filter((t) => t.date === e)
                  .sort((e, t) => (e.startHour || 0) - (t.startHour || 0)),
              [i],
            ),
            g = (0, a.useCallback)(
              (e, t) => {
                const a = {
                  id: crypto.randomUUID(),
                  date: e,
                  status: "pending",
                  duration: 1,
                  ticketType: "task",
                  userName: "ashserrao@ashtro.dev",
                  userType: "admin",
                  logTime: new Date().toISOString(),
                  ...t,
                };
                return "admin" === l
                  ? a
                  : {
                      ...a,
                      userName: r?.email || "demo@ashtro.dev",
                      userType: "demo",
                      calendarSync: !1,
                    };
              },
              [l, r],
            ),
            b = (0, a.useCallback)(
              (e, t, r) => {
                const a = `rec-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 7)}`,
                  n = ee(e, t.recurrence, r)
                    .slice(0, Z)
                    .map((e) => g(e, { ...t, recurrenceId: a, date: e })),
                  o = `${n.length} recurring task${1 === n.length ? "" : "s"}`;
                return (
                  m(l, (e) => [...e, ...n]),
                  "admin" !== l
                    ? (Te.success(`Created ${o}.`), n[0])
                    : ((function (e) {
                        return U("createSeries", { tasks: e.map(R) });
                      })(n)
                        .then((e) => {
                          const t = e?.created || [],
                            r = new Map(n.map((e, r) => [e.id, t[r]]));
                          (m("admin", (e) =>
                            e.map((e) => {
                              const t = r.get(e.id);
                              return t
                                ? {
                                    ...e,
                                    id: t["ticket id"] ?? e.id,
                                    ticketId: t["ticket id"] ?? e.ticketId,
                                    rowNumber: t.rowNumber ?? e.rowNumber,
                                  }
                                : e;
                            }),
                          ),
                            Te.success(`Created ${o}.`),
                            u(t.find((e) => e?.calendarError)));
                        })
                        .catch((e) => {
                          (console.warn(
                            "Failed to sync recurring tasks to sheet:",
                            e,
                          ),
                            m("admin", (e) =>
                              e.filter((e) => e.recurrenceId !== a),
                            ),
                            Te.error(
                              e.message ||
                                "The recurring tasks could not be created.",
                              { save: !0 },
                            ));
                        }),
                      n[0])
                );
              },
              [l, g, m, u],
            ),
            h = (0, a.useCallback)(
              function (e) {
                let t =
                  arguments.length > 1 && void 0 !== arguments[1]
                    ? arguments[1]
                    : {};
                const { repeatUntil: r, recurrence: a, ...n } = t;
                if (Y(a)) return b(e, { ...n, recurrence: a }, r);
                const o = g(e, { ...n, recurrence: "" }),
                  s = o.id;
                return "admin" !== l
                  ? (m(l, (e) => [...e, o]),
                    Te.success("Task created successfully."),
                    o)
                  : (m("admin", (e) => [...e, o]),
                    (function (e) {
                      return U("create", R(e));
                    })(o)
                      .then((e) => {
                        const t =
                            e?.["ticket id"] ??
                            e?.ticketId ??
                            e?.rowNumber ??
                            e?.id,
                          r = e?.rowNumber,
                          a = e?.["ticket id"] ?? e?.ticketId ?? t;
                        (null != t &&
                          m("admin", (e) =>
                            e.map((e) =>
                              e.id === s
                                ? {
                                    ...e,
                                    id: t,
                                    ticketId: a ?? e.ticketId,
                                    rowNumber: r ?? e.rowNumber,
                                  }
                                : e,
                            ),
                          ),
                          Te.success("Task created successfully."),
                          u(e));
                      })
                      .catch((e) => {
                        (console.warn("Failed to sync new task to sheet:", e),
                          Te.error(
                            e.message ||
                              "The task could not be created in the timeline.",
                            { save: !0 },
                          ));
                      }),
                    o);
              },
              [l, g, b, m, u],
            ),
            x = (0, a.useCallback)(
              (e, t) => {
                if ("admin" !== l)
                  return (
                    m(l, (r) =>
                      r.map((r) =>
                        r.id === e ? { ...r, ...t, calendarSync: !1 } : r,
                      ),
                    ),
                    void Te.success("Task updated successfully.")
                  );
                m("admin", (r) => {
                  const a = r.map((r) => (r.id === e ? { ...r, ...t } : r)),
                    n = a.find((t) => t.id === e);
                  return (
                    n &&
                      (function (e) {
                        let t =
                          arguments.length > 1 && void 0 !== arguments[1]
                            ? arguments[1]
                            : {};
                        const r = R(t),
                          a = t.rowNumber,
                          n = t.ticketId ?? t["ticket id"];
                        if (null == a)
                          return Promise.reject(
                            new Error(
                              "Cannot update a task without its sheet rowNumber",
                            ),
                          );
                        const l = { ...r };
                        return (
                          void 0 !== a && (l.rowNumber = a),
                          void 0 !== n && (l["ticket id"] = n),
                          U("update", l)
                        );
                      })(e, n)
                        .then((e) => {
                          (Te.success("Task updated successfully."), u(e));
                        })
                        .catch((e) => {
                          (console.warn(
                            "Failed to sync task update to sheet:",
                            e,
                          ),
                            Te.error(
                              e.message ||
                                "The task could not be updated in the timeline.",
                              { save: !0 },
                            ));
                        }),
                    a
                  );
                });
              },
              [l, m, u],
            ),
            y = (0, a.useCallback)(
              (e) => {
                const t = i.find((t) => t.id === e);
                (m(l, (t) => t.filter((t) => t.id !== e)),
                  "admin" === l
                    ? (function (e) {
                        let t =
                          arguments.length > 1 && void 0 !== arguments[1]
                            ? arguments[1]
                            : {};
                        const r = t.rowNumber,
                          a = t.ticketId ?? t["ticket id"];
                        if (null == r)
                          return Promise.reject(
                            new Error(
                              "Cannot delete a task without its sheet rowNumber",
                            ),
                          );
                        const n = { rowNumber: r };
                        return (
                          void 0 !== a && (n["ticket id"] = a),
                          U("delete", n)
                        );
                      })(e, t || {})
                        .then(() => Te.success("Task deleted successfully."))
                        .catch((e) => {
                          (console.warn(
                            "Failed to sync task delete to sheet:",
                            e,
                          ),
                            Te.error(
                              e.message ||
                                "The task could not be deleted from the timeline.",
                              { save: !0 },
                            ));
                        })
                    : Te.success("Task deleted successfully."));
              },
              [l, i, m],
            ),
            E = (0, a.useCallback)(
              (e) => (e ? i.filter((t) => t.recurrenceId === e) : []),
              [i],
            ),
            v = (0, a.useCallback)(
              (e) => {
                if (!e) return;
                const t = i.filter((t) => t.recurrenceId === e).length,
                  r = (e) => `${e} recurring task${1 === e ? "" : "s"}`;
                (m(l, (t) => t.filter((t) => t.recurrenceId !== e)),
                  "admin" === l
                    ? (function (e) {
                        return U("deleteSeries", { "recurrence id": e });
                      })(e)
                        .then((e) => {
                          (Te.success(`Deleted ${r(e?.deleted ?? t)}.`),
                            u(e),
                            f({ quiet: !0 }));
                        })
                        .catch((e) => {
                          (console.warn(
                            "Failed to delete recurring tasks from sheet:",
                            e,
                          ),
                            Te.error(
                              e.message ||
                                "The recurring tasks could not be deleted.",
                              { save: !0 },
                            ),
                            f({ quiet: !0 }));
                        })
                    : Te.success(`Deleted ${r(t)}.`));
              },
              [l, i, m, u, f],
            ),
            N = (0, a.useCallback)((e, t) => x(e, { startHour: t }), [x]),
            w = (0, a.useCallback)(() => i, [i]),
            k = (0, a.useMemo)(
              () => ({
                selectedDate: c,
                setSelectedDate: d,
                getTasksForDate: p,
                getAllTasks: w,
                addTask: h,
                updateTask: x,
                deleteTask: y,
                deleteTaskSeries: v,
                getSeriesTasks: E,
                moveTask: N,
                refreshTasks: f,
              }),
              [c, p, w, h, x, y, v, E, N, f],
            );
          return a.createElement(Je.Provider, { value: k }, t);
        }
        function Ke() {
          const e = (0, a.useContext)(Je);
          if (!e)
            throw new Error(
              "useTimeTracking must be used within a TimeTrackingProvider",
            );
          return e;
        }
        var Ye = r(8697),
          Qe = r(8414),
          Xe = r(4852),
          et = r(5404);
        const tt = [
            { value: 0, label: "At start time" },
            { value: 5, label: "5 minutes before" },
            { value: 10, label: "10 minutes before" },
            { value: 30, label: "30 minutes before" },
            { value: 60, label: "1 hour before" },
            { value: 120, label: "2 hours before" },
            { value: 1440, label: "1 day before" },
          ],
          rt = {
            date: (0, d.GP)(new Date(), "yyyy-MM-dd"),
            name: "",
            description: "",
            category: O[0].id,
            priority: "medium",
            startHour: 9,
            duration: 1,
            notes: "",
            calendarSync: !1,
            reminderMinutes: 30,
            recurrence: "none",
            repeatUntil: "",
          },
          at =
            "w-full rounded-lg border border-border bg-secondary/40 px-3 py-2 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus-visible:ring-2 focus-visible:ring-accent/40";
        function nt(e) {
          let {
            open: t,
            task: r,
            defaultHour: n,
            defaultDate: l,
            existingTasks: o = [],
            onClose: s,
            onSubmit: i,
            onDelete: c,
            copy: m = !1,
          } = e;
          const [u, f] = (0, a.useState)(rt),
            [g, b] = (0, a.useState)(""),
            [h, x] = (0, a.useState)(!1),
            { isAdmin: y } = Ge();
          let v, N, w, C;
          try {
            const e = Ke();
            ((v = e.getAllTasks),
              (N = e.addTask),
              (w = e.getSeriesTasks),
              (C = e.deleteTaskSeries));
          } catch (e) {}
          if (
            ((0, a.useEffect)(() => {
              t &&
                (b(""),
                x(Boolean(m && r)),
                f(
                  r
                    ? {
                        name: r.name || "",
                        description: r.description || "",
                        category: r.category || O[0].id,
                        priority: r.priority || "medium",
                        date:
                          r.date || l || (0, d.GP)(new Date(), "yyyy-MM-dd"),
                        startHour: r.startHour ?? n ?? 9,
                        duration: r.duration || 1,
                        notes: r.notes || "",
                        calendarSync: Boolean(r.calendarSync),
                        reminderMinutes: r.reminderMinutes ?? 30,
                        recurrence: "none",
                        repeatUntil: "",
                      }
                    : {
                        ...rt,
                        date: l || (0, d.GP)(new Date(), "yyyy-MM-dd"),
                        startHour: n ?? 9,
                      },
                ));
            }, [t, r, n, l, m]),
            !t)
          )
            return null;
          const A = Boolean(r) && !h,
            M = !A && Y(u.recurrence),
            T = M ? ee(u.date, u.recurrence, u.repeatUntil) : [u.date],
            j =
              A && r.recurrenceId && "function" == typeof w
                ? w(r.recurrenceId)
                : [],
            P = (e) => (t) => {
              const { value: r } = t.target;
              (b(""),
                f((t) => ({
                  ...t,
                  [e]:
                    "startHour" === e ||
                    "duration" === e ||
                    "reminderMinutes" === e
                      ? Number(r)
                      : r,
                })));
            };
          return a.createElement(
            "div",
            {
              className:
                "fixed inset-0 z-[100] flex items-start justify-center overflow-y-auto bg-black/60 p-4 sm:items-center",
            },
            a.createElement(
              "div",
              {
                className:
                  "my-8 max-h-[calc(100vh-4rem)] w-full max-w-md overflow-y-auto rounded-xl border border-border bg-card p-5 shadow-2xl sm:my-0",
              },
              a.createElement(
                "div",
                { className: "mb-4 flex items-center justify-between" },
                a.createElement(
                  "h3",
                  { className: "font-semibold text-card-foreground" },
                  h ? "Duplicate Task" : r ? "Edit Task" : "Add Task",
                ),
                a.createElement(
                  "button",
                  {
                    type: "button",
                    onClick: s,
                    className:
                      "rounded-md p-1 text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground",
                  },
                  a.createElement(Ye.A, { className: "h-4 w-4" }),
                ),
              ),
              h &&
                a.createElement(
                  "p",
                  { className: "-mt-2 mb-4 text-xs text-muted-foreground" },
                  "All details are copied. Pick a new date or time, because the copy can't overlap the original.",
                ),
              a.createElement(
                "form",
                {
                  onSubmit: (e) => {
                    if ((e.preventDefault(), !u.name.trim())) return;
                    const t = "function" == typeof v ? v() : o;
                    if (M) {
                      if (!u.repeatUntil || u.repeatUntil < u.date)
                        return void b(
                          'Pick a "repeat until" date on or after the start date.',
                        );
                      if (T.length > Z)
                        return void b(
                          'A recurring task can have at most 120 occurrences. Pick an earlier "repeat until" date.',
                        );
                    }
                    for (const e of T) {
                      const a = { ...u, date: e },
                        n = t.find((e) => (!A || e.id !== r.id) && L(a, e));
                      if (n) {
                        const t = M
                          ? `On ${(0, d.GP)((0, p.H)(e), "MMM d, yyyy")}, this`
                          : "This";
                        return void b(
                          `${t} overlaps with "${n.name}" (${D(n.startHour)}).`,
                        );
                      }
                    }
                    const {
                        recurrence: a,
                        repeatUntil: n,
                        ...l
                      } = y ? u : { ...u, calendarSync: !1 },
                      c = A ? l : { ...l, recurrence: a, repeatUntil: n };
                    if (h && "function" == typeof N)
                      return (
                        N(c.date, {
                          status: r.status,
                          ticketType: r.ticketType,
                          ...c,
                        }),
                        void s()
                      );
                    i(c);
                  },
                  className: "space-y-3",
                },
                a.createElement(
                  "div",
                  null,
                  a.createElement(
                    "label",
                    { className: "mb-1 block text-xs text-muted-foreground" },
                    "Name",
                  ),
                  a.createElement("input", {
                    className: at,
                    value: u.name,
                    onChange: P("name"),
                    placeholder: "Task name",
                    autoFocus: !0,
                    required: !0,
                  }),
                ),
                a.createElement(
                  "div",
                  null,
                  a.createElement(
                    "label",
                    { className: "mb-1 block text-xs text-muted-foreground" },
                    "Description",
                  ),
                  a.createElement("input", {
                    className: at,
                    value: u.description,
                    onChange: P("description"),
                    placeholder: "Optional description",
                  }),
                ),
                a.createElement(
                  "div",
                  { className: "grid grid-cols-2 gap-3" },
                  a.createElement(
                    "div",
                    null,
                    a.createElement(
                      "label",
                      { className: "mb-1 block text-xs text-muted-foreground" },
                      "Date",
                    ),
                    a.createElement("input", {
                      type: "date",
                      className: at,
                      value: u.date,
                      onChange: P("date"),
                      required: !0,
                    }),
                  ),
                  a.createElement(
                    "div",
                    null,
                    a.createElement(
                      "label",
                      { className: "mb-1 block text-xs text-muted-foreground" },
                      "Category",
                    ),
                    a.createElement(
                      "select",
                      {
                        className: E(at, "appearance-none"),
                        value: u.category,
                        onChange: P("category"),
                      },
                      O.map((e) =>
                        a.createElement(
                          "option",
                          { key: e.id, value: e.id },
                          e.name,
                        ),
                      ),
                    ),
                  ),
                  a.createElement(
                    "div",
                    null,
                    a.createElement(
                      "label",
                      { className: "mb-1 block text-xs text-muted-foreground" },
                      "Priority",
                    ),
                    a.createElement(
                      "select",
                      {
                        className: E(at, "appearance-none"),
                        value: u.priority,
                        onChange: P("priority"),
                      },
                      Object.entries(_).map((e) => {
                        let [t, r] = e;
                        return a.createElement(
                          "option",
                          { key: t, value: t },
                          r.label,
                        );
                      }),
                    ),
                  ),
                  a.createElement(
                    "div",
                    null,
                    a.createElement(
                      "label",
                      { className: "mb-1 block text-xs text-muted-foreground" },
                      "Start time",
                    ),
                    a.createElement(
                      "select",
                      {
                        className: E(at, "appearance-none"),
                        value: u.startHour,
                        onChange: P("startHour"),
                      },
                      S.map((e) =>
                        a.createElement("option", { key: e, value: e }, D(e)),
                      ),
                    ),
                  ),
                  a.createElement(
                    "div",
                    null,
                    a.createElement(
                      "label",
                      { className: "mb-1 block text-xs text-muted-foreground" },
                      "Duration (hrs)",
                    ),
                    a.createElement("input", {
                      type: "number",
                      min: 0.25,
                      max: 12,
                      step: 0.25,
                      className: at,
                      value: u.duration,
                      onChange: P("duration"),
                    }),
                  ),
                ),
                g &&
                  a.createElement(
                    "p",
                    { className: "text-sm text-destructive", role: "alert" },
                    g,
                  ),
                a.createElement(
                  "div",
                  null,
                  a.createElement(
                    "label",
                    { className: "mb-1 block text-xs text-muted-foreground" },
                    "Notes",
                  ),
                  a.createElement("textarea", {
                    className: E(at, "min-h-[70px] resize-none"),
                    value: u.notes,
                    onChange: P("notes"),
                    placeholder: "Optional notes",
                  }),
                ),
                !A &&
                  a.createElement(
                    "div",
                    {
                      className:
                        "rounded-lg border border-border bg-secondary/20 p-3",
                    },
                    a.createElement(
                      "div",
                      { className: "grid grid-cols-2 gap-3" },
                      a.createElement(
                        "div",
                        null,
                        a.createElement(
                          "label",
                          {
                            className:
                              "mb-1 flex items-center gap-1.5 text-xs text-muted-foreground",
                          },
                          a.createElement(Qe.A, { className: "h-3.5 w-3.5" }),
                          "Repeat",
                        ),
                        a.createElement(
                          "select",
                          {
                            className: E(at, "appearance-none"),
                            value: u.recurrence,
                            onChange: (e) => {
                              const t = e.target.value;
                              (b(""),
                                f((e) => ({
                                  ...e,
                                  recurrence: t,
                                  repeatUntil:
                                    e.repeatUntil && e.repeatUntil >= e.date
                                      ? e.repeatUntil
                                      : X(e.date, t),
                                })));
                            },
                          },
                          J.map((e) =>
                            a.createElement(
                              "option",
                              { key: e.value, value: e.value },
                              e.label,
                            ),
                          ),
                        ),
                      ),
                      M &&
                        a.createElement(
                          "div",
                          null,
                          a.createElement(
                            "label",
                            {
                              className:
                                "mb-1 block text-xs text-muted-foreground",
                            },
                            "Repeat until",
                          ),
                          a.createElement("input", {
                            type: "date",
                            className: at,
                            min: u.date,
                            value: u.repeatUntil,
                            onChange: P("repeatUntil"),
                            required: !0,
                          }),
                        ),
                    ),
                    M &&
                      T.length > 0 &&
                      a.createElement(
                        "p",
                        { className: "mt-2 text-xs text-muted-foreground" },
                        T.length > Z
                          ? "Too many occurrences (max 120)."
                          : `Creates ${T.length} task${1 === T.length ? "" : "s"}, ${(0, d.GP)((0, p.H)(T[0]), "MMM d")} to ${(0, d.GP)((0, p.H)(T[T.length - 1]), "MMM d, yyyy")}.`,
                      ),
                  ),
                A &&
                  r.recurrenceId &&
                  a.createElement(
                    "div",
                    {
                      className:
                        "rounded-lg border border-border bg-secondary/20 p-3",
                    },
                    a.createElement(
                      "p",
                      {
                        className:
                          "flex items-center gap-2 text-sm text-foreground",
                      },
                      a.createElement(Qe.A, {
                        className: "h-4 w-4 text-muted-foreground",
                      }),
                      "Repeats ",
                      Q(r.recurrence).toLowerCase() || "regularly",
                      " · ",
                      j.length,
                      " task",
                      1 === j.length ? "" : "s",
                      " in this series",
                    ),
                    a.createElement(
                      "p",
                      { className: "mt-1 text-xs text-muted-foreground" },
                      "Changes you save here apply to this task only.",
                    ),
                    "function" == typeof C &&
                      a.createElement(
                        k,
                        {
                          type: "button",
                          variant: "destructive",
                          size: "sm",
                          className: "mt-3",
                          onClick: () => {
                            const e = j.length;
                            window.confirm(
                              `Delete all ${e} task${1 === e ? "" : "s"} in this recurring series? This can't be undone.`,
                            ) && (C(r.recurrenceId), s());
                          },
                        },
                        "Delete all ",
                        j.length,
                        " in series",
                      ),
                  ),
                a.createElement(
                  "div",
                  {
                    className:
                      "rounded-lg border border-border bg-secondary/20 p-3",
                  },
                  a.createElement(
                    "label",
                    {
                      className: E(
                        "flex items-center gap-2 text-sm text-foreground",
                        y ? "cursor-pointer" : "cursor-not-allowed opacity-60",
                      ),
                    },
                    a.createElement("input", {
                      type: "checkbox",
                      className: "h-4 w-4 accent-current",
                      disabled: !y,
                      checked: y && u.calendarSync,
                      onChange: (e) =>
                        f((t) => ({ ...t, calendarSync: e.target.checked })),
                    }),
                    a.createElement(Xe.A, {
                      className: "h-4 w-4 text-muted-foreground",
                    }),
                    "Add to Google Calendar",
                  ),
                  !y &&
                    a.createElement(
                      "p",
                      { className: "mt-2 text-xs text-muted-foreground" },
                      "Not available with a demo account.",
                    ),
                  y &&
                    u.calendarSync &&
                    a.createElement(
                      "div",
                      { className: "mt-3" },
                      a.createElement(
                        "label",
                        {
                          className: "mb-1 block text-xs text-muted-foreground",
                        },
                        "Reminder",
                      ),
                      a.createElement(
                        "select",
                        {
                          className: E(at, "appearance-none"),
                          value: u.reminderMinutes,
                          onChange: P("reminderMinutes"),
                        },
                        tt.map((e) =>
                          a.createElement(
                            "option",
                            { key: e.value, value: e.value },
                            e.label,
                          ),
                        ),
                      ),
                    ),
                ),
                a.createElement(
                  "div",
                  { className: "flex items-center justify-between pt-2" },
                  A
                    ? a.createElement(
                        "div",
                        { className: "flex gap-2" },
                        c &&
                          a.createElement(
                            k,
                            {
                              type: "button",
                              variant: "destructive",
                              size: "sm",
                              onClick: () => c(r.id),
                            },
                            "Delete",
                          ),
                        "function" == typeof N &&
                          a.createElement(
                            k,
                            {
                              type: "button",
                              variant: "ghost",
                              size: "sm",
                              onClick: () => {
                                (b(""), x(!0));
                              },
                            },
                            a.createElement(et.A, { className: "h-4 w-4" }),
                            "Duplicate",
                          ),
                      )
                    : a.createElement("span", null),
                  a.createElement(
                    "div",
                    { className: "flex gap-2" },
                    a.createElement(
                      k,
                      {
                        type: "button",
                        variant: "ghost",
                        size: "sm",
                        onClick: s,
                      },
                      "Cancel",
                    ),
                    a.createElement(
                      k,
                      { type: "submit", size: "sm" },
                      h
                        ? "Create copy"
                        : r
                          ? "Save"
                          : M
                            ? `Add ${T.length} tasks`
                            : "Add task",
                    ),
                  ),
                ),
              ),
            ),
          );
        }
        const lt = new Set(["completed", "done"]),
          ot = (e) => lt.has(String(e.status || "").toLowerCase());
        function st(e) {
          let t = 0,
            r = new Date();
          for (
            e.has((0, d.GP)(r, "yyyy-MM-dd")) || (r = (0, m.e)(r, 1));
            e.has((0, d.GP)(r, "yyyy-MM-dd"));
          )
            ((t += 1), (r = (0, m.e)(r, 1)));
          return t;
        }
        const it = function (e) {
            let { onEditTask: t } = e;
            const {
                getAllTasks: r,
                addTask: n,
                updateTask: l,
                deleteTask: o,
              } = Ke(),
              s = (0, a.useMemo)(() => r?.() || [], [r]),
              i = (0, a.useMemo)(
                () =>
                  j.map((e) => {
                    const t = s.filter((t) => t.category === e.id),
                      r = new Set(
                        t
                          .filter(ot)
                          .map((e) => e.date)
                          .filter(Boolean),
                      );
                    return {
                      category: e,
                      tasks: t,
                      doneDateSet: r,
                      streak: st(r),
                    };
                  }),
                [s],
              ),
              [x, y] = (0, a.useState)(() => i[0]?.category.id ?? null),
              v = i.find((e) => e.category.id === x) ?? i[0],
              [N, w] = (0, a.useState)(null),
              C = new Date(),
              S = (0, a.useMemo)(
                () => (0, u.k)({ start: (0, m.e)(C, 29), end: C }),
                [],
              ),
              A = S.slice(-7),
              M = () => w(null);
            return a.createElement(
              "section",
              { id: "habits", className: "min-h-full bg-[#000000]" },
              a.createElement(c, {
                hexRadius: 60,
                viewWidth: 900,
                viewHeight: 600,
              }),
              a.createElement(
                "div",
                {
                  className:
                    "container mx-auto px-3 pb-6 sm:px-4 sm:pb-8 md:px-6",
                },
                a.createElement(
                  "div",
                  {
                    className:
                      "overflow-hidden rounded-xl border border-border bg-card",
                  },
                  a.createElement(
                    "div",
                    {
                      className:
                        "flex flex-wrap items-center justify-between gap-3 border-b border-border bg-muted/30 px-4 py-3",
                    },
                    a.createElement(
                      "div",
                      { className: "flex items-center gap-2" },
                      a.createElement(g.A, {
                        className: "h-5 w-5 text-muted-foreground",
                      }),
                      a.createElement(
                        "div",
                        null,
                        a.createElement(
                          "h3",
                          { className: "font-semibold text-card-foreground" },
                          "Habit Tracker",
                        ),
                        a.createElement(
                          "p",
                          { className: "text-sm text-muted-foreground" },
                          i.length,
                          " habits • last ",
                          30,
                          " days shown",
                        ),
                      ),
                    ),
                  ),
                  a.createElement(
                    "div",
                    {
                      className:
                        "grid grid-cols-1 gap-3 border-b border-border/50 p-3 sm:grid-cols-2 lg:grid-cols-3",
                    },
                    i.map((e) => {
                      const t = e.category.id === v?.category.id;
                      return a.createElement(
                        "button",
                        {
                          type: "button",
                          key: e.category.id,
                          onClick: () => y(e.category.id),
                          className: E(
                            "rounded-lg border border-border/60 p-3 text-left transition-colors hover:bg-secondary/40",
                            t && "border-primary/50 bg-primary/10",
                          ),
                        },
                        a.createElement(
                          "div",
                          {
                            className:
                              "flex items-center justify-between gap-2",
                          },
                          a.createElement(
                            "div",
                            { className: "flex min-w-0 items-center gap-2" },
                            a.createElement("span", {
                              className: E(
                                "h-2.5 w-2.5 flex-shrink-0 rounded-full",
                                e.category?.solidBgColor || "",
                              ),
                            }),
                            a.createElement(
                              "span",
                              {
                                className:
                                  "truncate text-sm font-medium text-card-foreground",
                              },
                              e.category.label,
                            ),
                          ),
                          a.createElement(
                            "span",
                            {
                              className:
                                "flex flex-shrink-0 items-center gap-1 text-xs font-medium text-amber-500",
                            },
                            a.createElement(g.A, { className: "h-3 w-3" }),
                            e.streak,
                          ),
                        ),
                        a.createElement(
                          "div",
                          { className: "mt-2 flex items-center gap-1" },
                          A.map((t) => {
                            const r = (0, d.GP)(t, "yyyy-MM-dd"),
                              n = e.doneDateSet.has(r);
                            return a.createElement("span", {
                              key: r,
                              title: (0, d.GP)(t, "MMM d"),
                              className: E(
                                "h-3.5 w-3.5 flex-1 rounded-sm",
                                n
                                  ? e.category?.solidBgColor || ""
                                  : "bg-muted/30",
                              ),
                            });
                          }),
                        ),
                      );
                    }),
                  ),
                  v &&
                    a.createElement(
                      "div",
                      { className: "p-4" },
                      a.createElement(
                        "div",
                        {
                          className:
                            "mb-3 flex flex-wrap items-center justify-between gap-3",
                        },
                        a.createElement(
                          "div",
                          null,
                          a.createElement(
                            "h4",
                            { className: "font-medium text-card-foreground" },
                            v.category.label,
                          ),
                          a.createElement(
                            "p",
                            { className: "text-sm text-muted-foreground" },
                            v.streak,
                            "-day streak •",
                            " ",
                            v.doneDateSet.size,
                            " check-ins in last",
                            " ",
                            30,
                            " days",
                          ),
                        ),
                        a.createElement(
                          k,
                          {
                            size: "sm",
                            onClick: () =>
                              ((e) => {
                                const t = (0, d.GP)(new Date(), "yyyy-MM-dd"),
                                  r = e.tasks.find((e) => e.date === t);
                                r
                                  ? l(r.id, { status: "completed" })
                                  : w({
                                      task: null,
                                      category: e.category.id,
                                      date: t,
                                    });
                              })(v),
                          },
                          a.createElement(b.A, { className: "mr-2 h-4 w-4" }),
                          "Log today",
                        ),
                      ),
                      a.createElement(
                        "div",
                        {
                          className:
                            "grid grid-cols-10 gap-1.5 sm:grid-cols-[repeat(15,minmax(0,1fr))] lg:grid-cols-[repeat(30,minmax(0,1fr))]",
                        },
                        S.map((e) => {
                          const t = (0, d.GP)(e, "yyyy-MM-dd"),
                            r = v.doneDateSet.has(t),
                            n = (0, f.r)(e, C);
                          return a.createElement("div", {
                            key: t,
                            title: `${(0, d.GP)(e, "EEE, MMM d")}${r ? " • done" : ""}`,
                            className: E(
                              "aspect-square rounded-sm",
                              r
                                ? v.category?.solidBgColor || ""
                                : "bg-muted/30",
                              n && "ring-1 ring-primary",
                            ),
                          });
                        }),
                      ),
                      a.createElement(
                        "div",
                        {
                          className:
                            "mt-4 flex items-center gap-1.5 text-sm font-medium text-card-foreground",
                        },
                        a.createElement(h.A, {
                          className: "h-4 w-4 text-muted-foreground",
                        }),
                        "Recent entries",
                      ),
                      a.createElement(
                        "div",
                        {
                          className:
                            "mt-2 max-h-64 overflow-y-auto rounded-lg border border-border/50",
                        },
                        0 === v.tasks.length &&
                          a.createElement(
                            "div",
                            {
                              className:
                                "p-4 text-center text-sm text-muted-foreground",
                            },
                            "No entries logged for this habit yet.",
                          ),
                        [...v.tasks]
                          .sort((e, t) => (e.date < t.date ? 1 : -1))
                          .slice(0, 20)
                          .map((e) =>
                            a.createElement(
                              "div",
                              {
                                key: e.id,
                                className:
                                  "flex items-center justify-between gap-2 border-b border-border/50 px-3 py-2 text-sm last:border-0",
                              },
                              a.createElement(
                                "span",
                                { className: "text-muted-foreground" },
                                e.date &&
                                  (0, d.GP)((0, p.H)(e.date), "EEE, MMM d"),
                              ),
                              a.createElement(
                                "span",
                                { className: "truncate text-card-foreground" },
                                e.name,
                              ),
                              a.createElement(
                                "span",
                                {
                                  className: E(
                                    "flex-shrink-0 rounded-full border px-2 py-0.5 text-xs capitalize",
                                    ot(e)
                                      ? "border-emerald-500/30 bg-emerald-500/15 text-emerald-500"
                                      : "border-border bg-secondary/40 text-muted-foreground",
                                  ),
                                },
                                e.status || "logged",
                              ),
                            ),
                          ),
                      ),
                    ),
                ),
              ),
              a.createElement(nt, {
                open: Boolean(N),
                task: N?.task ?? null,
                defaultCategory: N?.category,
                defaultDate: N?.date,
                existingTasks: v?.tasks ?? [],
                onClose: M,
                onSubmit: (e) => {
                  if (N?.task) l(N.task.id, e);
                  else {
                    const t = e.date || N?.date;
                    n(t, {
                      ...e,
                      category: N?.category,
                      status: e.status || "completed",
                    });
                  }
                  M();
                },
                onDelete: (e) => {
                  (o(e), M());
                },
              }),
            );
          },
          ct = () => {
            const [e, t] = (0, a.useState)([]);
            return a.createElement(
              "section",
              { id: "home", className: "relative min-h-full overflow-hidden" },
              a.createElement(c, {
                hexRadius: 60,
                viewWidth: 900,
                viewHeight: 600,
              }),
              a.createElement(it, null),
            );
          };
        var dt = r(9436),
          mt = r(5042),
          ut = r(9230);
        function ft() {
          return (
            (ft = Object.assign
              ? Object.assign.bind()
              : function (e) {
                  for (var t = 1; t < arguments.length; t++) {
                    var r = arguments[t];
                    for (var a in r)
                      ({}).hasOwnProperty.call(r, a) && (e[a] = r[a]);
                  }
                  return e;
                }),
            ft.apply(null, arguments)
          );
        }
        const pt = (0, a.createContext)(null);
        function gt(e) {
          let { children: t } = e;
          const [r, n] = (0, a.useState)(!1),
            l = (0, a.useRef)(null);
          return (
            (0, a.useEffect)(() => {
              if (r)
                return (
                  document.addEventListener("mousedown", e),
                  document.addEventListener("touchstart", e),
                  () => {
                    (document.removeEventListener("mousedown", e),
                      document.removeEventListener("touchstart", e));
                  }
                );
              function e(e) {
                l.current && !l.current.contains(e.target) && n(!1);
              }
            }, [r]),
            a.createElement(
              pt.Provider,
              { value: { open: r, setOpen: n } },
              a.createElement(
                "div",
                { ref: l, className: "relative inline-block" },
                t,
              ),
            )
          );
        }
        function bt(e) {
          let { asChild: t, children: r, ...n } = e;
          const { open: l, setOpen: o } = (0, a.useContext)(pt),
            s = (e) => {
              (r.props.onClick?.(e), n.onClick?.(e), o(!l));
            };
          return t
            ? (0, a.cloneElement)(r, { ...n, onClick: s })
            : a.createElement(
                "button",
                ft({ type: "button" }, n, { onClick: s }),
                r,
              );
        }
        function ht(e) {
          let { align: t = "start", className: r, children: n } = e;
          const { open: l } = (0, a.useContext)(pt);
          return l
            ? a.createElement(
                "div",
                {
                  className: E(
                    "absolute z-50 mt-2 min-w-[10rem] rounded-lg border border-border bg-card p-1 shadow-xl",
                    "end" === t ? "right-0" : "left-0",
                    r,
                  ),
                },
                n,
              )
            : null;
        }
        function xt(e) {
          let { className: t, onClick: r, children: n, ...l } = e;
          const { setOpen: o } = (0, a.useContext)(pt);
          return a.createElement(
            "button",
            ft(
              {
                type: "button",
                className: E(
                  "flex w-full items-center rounded-md px-2 py-1.5 text-left text-sm text-foreground transition-colors hover:bg-secondary",
                  t,
                ),
                onClick: (e) => {
                  (r?.(e), o(!1));
                },
              },
              l,
            ),
            n,
          );
        }
        function yt(e) {
          let { className: t } = e;
          return a.createElement("div", {
            className: E("my-1 h-px bg-border", t),
          });
        }
        var Et = r(990);
        function vt() {
          return (
            (vt = Object.assign
              ? Object.assign.bind()
              : function (e) {
                  for (var t = 1; t < arguments.length; t++) {
                    var r = arguments[t];
                    for (var a in r)
                      ({}).hasOwnProperty.call(r, a) && (e[a] = r[a]);
                  }
                  return e;
                }),
            vt.apply(null, arguments)
          );
        }
        const Nt = Et.bL,
          wt = Et.l9;
        function kt(e) {
          let { className: t, children: r, side: n = "right", ...l } = e;
          return a.createElement(
            Et.ZL,
            null,
            a.createElement(Et.hJ, {
              className:
                "fixed inset-0 z-50 bg-black/60 data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0",
            }),
            a.createElement(
              Et.UC,
              vt(
                {
                  className: E(
                    "fixed z-50 flex flex-col gap-4 bg-background text-foreground shadow-lg transition ease-in-out",
                    "data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:duration-300 data-[state=open]:duration-500",
                    "right" === n &&
                      "inset-y-0 right-0 h-full w-3/4 border-l border-border data-[state=closed]:slide-out-to-right data-[state=open]:slide-in-from-right sm:max-w-sm",
                    "left" === n &&
                      "inset-y-0 left-0 h-full w-3/4 border-r border-border data-[state=closed]:slide-out-to-left data-[state=open]:slide-in-from-left sm:max-w-sm",
                    t,
                  ),
                },
                l,
              ),
              r,
              a.createElement(
                Et.bm,
                {
                  className:
                    "absolute right-4 top-4 rounded-sm opacity-70 transition-opacity hover:opacity-100 focus:outline-none focus-visible:ring-2 focus-visible:ring-accent/40",
                },
                a.createElement(Ye.A, { className: "h-4 w-4" }),
                a.createElement("span", { className: "sr-only" }, "Close"),
              ),
            ),
          );
        }
        function Ct(e) {
          let { className: t, ...r } = e;
          return a.createElement(
            Et.hE,
            vt({ className: E("font-semibold text-foreground", t) }, r),
          );
        }
        function St(e) {
          let { className: t, ...r } = e;
          return a.createElement(
            Et.VY,
            vt({ className: E("text-sm text-muted-foreground", t) }, r),
          );
        }
        Et.bm;
        var At = r(1316),
          Mt = r(5700);
        function Tt() {
          return (
            (Tt = Object.assign
              ? Object.assign.bind()
              : function (e) {
                  for (var t = 1; t < arguments.length; t++) {
                    var r = arguments[t];
                    for (var a in r)
                      ({}).hasOwnProperty.call(r, a) && (e[a] = r[a]);
                  }
                  return e;
                }),
            Tt.apply(null, arguments)
          );
        }
        const Lt = Mt.bL,
          Dt = Mt.l9;
        function Ot(e) {
          let {
            className: t,
            align: r = "center",
            sideOffset: n = 4,
            ...l
          } = e;
          return a.createElement(
            Mt.ZL,
            null,
            a.createElement(
              Mt.UC,
              Tt(
                {
                  align: r,
                  sideOffset: n,
                  className: E(
                    "z-50 w-72 origin-[--radix-popover-content-transform-origin] rounded-lg border border-border bg-card p-4 text-card-foreground shadow-xl outline-none",
                    "data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-95",
                    "data-[side=bottom]:slide-in-from-top-2 data-[side=left]:slide-in-from-right-2 data-[side=right]:slide-in-from-left-2 data-[side=top]:slide-in-from-bottom-2",
                    t,
                  ),
                },
                l,
              ),
            ),
          );
        }
        Mt.bm;
        var jt = r(8376),
          Pt = r(5773),
          Ht = r(8007),
          _t = r(9804),
          Bt = r(7946),
          zt = r(418),
          $t = r(7213),
          It = r(1104);
        const Rt = {
          success: {
            label: "Success",
            icon: _t.A,
            iconClass: "bg-emerald-500/15 text-emerald-400",
            barClass: "bg-emerald-500",
          },
          error: {
            label: "Error",
            icon: Bt.A,
            iconClass: "bg-rose-500/15 text-rose-400",
            barClass: "bg-rose-500",
          },
          warning: {
            label: "Warning",
            icon: zt.A,
            iconClass: "bg-amber-500/15 text-amber-400",
            barClass: "bg-amber-500",
          },
          info: {
            label: "Info",
            icon: $t.A,
            iconClass: "bg-sky-500/15 text-sky-400",
            barClass: "bg-sky-500",
          },
          loading: {
            label: "In progress",
            icon: It.A,
            iconClass: "bg-brand-soft text-brand-fg [&_svg]:animate-spin",
            barClass: "bg-brand",
          },
        };
        function Ft(e) {
          return Rt[e] ?? Rt.info;
        }
        function Ut() {
          const { toasts: e } = Le(),
            [t, r] = (0, a.useState)(!1),
            [n, l] = (0, a.useState)(!1),
            [o, s] = (0, a.useState)(
              () => "undefined" != typeof document && document.hidden,
            );
          ((0, a.useEffect)(() => {
            const e = () => s(document.hidden);
            return (
              document.addEventListener("visibilitychange", e),
              () => document.removeEventListener("visibilitychange", e)
            );
          }, []),
            (0, a.useEffect)(() => {
              0 === e.length && (r(!1), l(!1));
            }, [e.length]));
          const i = t || n || o;
          return a.createElement(
            "section",
            {
              "aria-label": "Notifications",
              className:
                "pointer-events-none fixed inset-x-0 bottom-0 z-[100] flex justify-center p-4 md:inset-x-auto md:right-0 md:p-6",
            },
            a.createElement(
              "ol",
              {
                className: "flex w-full flex-col gap-2 md:w-[380px]",
                onMouseEnter: () => r(!0),
                onMouseLeave: () => r(!1),
                onFocus: () => l(!0),
                onBlur: (e) => {
                  e.currentTarget.contains(e.relatedTarget) || l(!1);
                },
              },
              e.map((e) =>
                a.createElement(Gt, { key: e.id, toast: e, paused: i }),
              ),
            ),
          );
        }
        function Gt(e) {
          let { toast: t, paused: r } = e;
          const { icon: n, iconClass: l, barClass: o } = Ft(t.type),
            s = Number.isFinite(t.duration),
            i = () => Te.dismiss(t.id);
          return a.createElement(
            "li",
            {
              role: "error" === t.type ? "alert" : "status",
              "aria-atomic": "true",
              "data-state": t.open ? "open" : "closed",
              onKeyDown: (e) => {
                "Escape" === e.key && i();
              },
              className: E(
                "pointer-events-auto relative flex w-full items-start gap-3 overflow-hidden rounded-xl p-4 pr-11 shadow-lg",
                "bg-card ring-1 ring-border",
                "data-[state=open]:animate-in data-[state=open]:fade-in-0 data-[state=open]:slide-in-from-bottom-4 md:data-[state=open]:slide-in-from-right-8",
                "data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=closed]:zoom-out-95 data-[state=closed]:fill-mode-forwards",
              ),
            },
            a.createElement(
              "span",
              {
                "aria-hidden": "true",
                className: E(
                  "flex h-8 w-8 shrink-0 items-center justify-center rounded-full",
                  l,
                ),
              },
              a.createElement(n, { className: "h-[18px] w-[18px]" }),
            ),
            a.createElement(
              "div",
              { className: "min-w-0 flex-1 pt-1" },
              a.createElement(
                "p",
                {
                  className:
                    "text-sm font-semibold leading-snug text-foreground",
                },
                t.title,
              ),
              t.description &&
                a.createElement(
                  "p",
                  { className: "mt-1 text-sm text-muted-foreground" },
                  t.description,
                ),
              t.action &&
                a.createElement(
                  "button",
                  {
                    type: "button",
                    onClick: () => {
                      (t.action.onClick?.(), i());
                    },
                    className:
                      "-ml-2 mt-2 rounded-md px-2 py-1 text-sm font-semibold text-brand-fg outline-none transition-colors hover:bg-brand-soft focus-visible:ring-[3px] focus-visible:ring-brand-fg/40",
                  },
                  t.action.label,
                ),
            ),
            a.createElement(
              "button",
              {
                type: "button",
                onClick: i,
                "aria-label": "Dismiss notification",
                className:
                  "absolute right-2 top-2 rounded-md p-1.5 text-muted-foreground outline-none transition-colors hover:bg-white/10 hover:text-foreground focus-visible:ring-[3px] focus-visible:ring-brand-fg/40",
              },
              a.createElement(Ye.A, { className: "h-4 w-4" }),
            ),
            s &&
              t.open &&
              a.createElement("span", {
                key: t.version,
                "aria-hidden": "true",
                onAnimationEnd: (e) => {
                  e.target === e.currentTarget && i();
                },
                className: E(
                  "absolute bottom-0 left-0 h-[3px] w-full origin-left opacity-70",
                  o,
                ),
                style: {
                  animation: `toast-timer ${t.duration}ms linear forwards`,
                  animationPlayState: r ? "paused" : "running",
                },
              }),
          );
        }
        function Wt(e) {
          let { children: t } = e;
          const { user: r } = Ge(),
            n = r?.email ?? r?.username ?? null;
          return (
            (0, a.useLayoutEffect)(() => {
              !(function (e) {
                let t =
                  arguments.length > 1 && void 0 !== arguments[1]
                    ? arguments[1]
                    : [];
                const r = e ? `taskplanner.notifications.inbox.${e}` : null;
                if (r !== ce) {
                  if (((ce = r), ce)) {
                    const e = ne(ce, null);
                    Array.isArray(e)
                      ? (ie = e)
                      : ((ie = t.map((e) => ({
                          id: oe(),
                          read: !1,
                          createdAt: Date.now(),
                          ...e,
                        }))),
                        Ee());
                  } else ie = [];
                  pe();
                }
              })(
                n,
                n
                  ? [
                      {
                        type: "info",
                        title: "Welcome to Ashtro Planner",
                        description:
                          "Plan your day in the Time Planner and track progress in Project Track.",
                        href: "/time-planner",
                        createdAt: Date.now() - 12e4,
                      },
                    ]
                  : [],
              );
            }, [n]),
            a.createElement(a.Fragment, null, t, a.createElement(Ut, null))
          );
        }
        function qt() {
          const { inbox: e, prefs: t } = Le(),
            r = (0, a.useMemo)(() => e.filter((e) => !e.read).length, [e]);
          return {
            notifications: e,
            unreadCount: r,
            prefs: t,
            notify: Te,
            addNotification: Ne,
            markRead: (e) => we(e, !0),
            markUnread: (e) => we(e, !1),
            markAllRead: ke,
            remove: Ce,
            clearAll: Se,
            restore: Ae,
            setPrefs: Me,
          };
        }
        const Jt = [
          ["year", 31536e6],
          ["month", 2592e6],
          ["week", 6048e5],
          ["day", 864e5],
          ["hour", 36e5],
          ["minute", 6e4],
        ];
        function Zt(e) {
          let {
            items: t,
            onNavigate: r,
            emptyTitle: n = "You're all caught up",
            emptyDescription: l = "New notifications will show up here.",
            className: o,
          } = e;
          const s = (function () {
            let e =
              arguments.length > 0 && void 0 !== arguments[0]
                ? arguments[0]
                : 6e4;
            const [t, r] = (0, a.useState)(Date.now);
            return (
              (0, a.useEffect)(() => {
                const t = setInterval(() => r(Date.now()), e);
                return () => clearInterval(t);
              }, [e]),
              t
            );
          })();
          return 0 === t.length
            ? a.createElement(
                "div",
                {
                  className:
                    "flex flex-col items-center gap-2 px-6 py-10 text-center",
                },
                a.createElement(
                  "span",
                  {
                    className:
                      "flex h-11 w-11 items-center justify-center rounded-full bg-brand-soft text-brand-fg",
                  },
                  a.createElement(jt.A, { className: "h-5 w-5" }),
                ),
                a.createElement("p", { className: "text-sm font-semibold" }, n),
                a.createElement(
                  "p",
                  { className: "text-xs text-muted-foreground" },
                  l,
                ),
              )
            : a.createElement(
                "ul",
                { className: E("divide-y divide-border", o) },
                t.map((e) =>
                  a.createElement(Vt, {
                    key: e.id,
                    item: e,
                    now: s,
                    onNavigate: r,
                  }),
                ),
              );
        }
        function Vt(e) {
          let { item: t, now: r, onNavigate: n } = e;
          const { markRead: l, markUnread: o, remove: i } = qt(),
            { icon: c, iconClass: d, label: m } = Ft(t.type),
            u = !t.read,
            f = a.createElement(
              a.Fragment,
              null,
              a.createElement(
                "span",
                {
                  "aria-hidden": "true",
                  className: E(
                    "mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-full",
                    d,
                  ),
                },
                a.createElement(c, { className: "h-4 w-4" }),
              ),
              a.createElement(
                "span",
                { className: "min-w-0 flex-1" },
                a.createElement(
                  "span",
                  { className: "sr-only" },
                  u ? "Unread" : "Read",
                  " ",
                  m.toLowerCase(),
                  " notification:",
                  " ",
                ),
                a.createElement(
                  "span",
                  {
                    className: E(
                      "block text-sm leading-snug",
                      u ? "font-semibold" : "font-medium text-muted-foreground",
                    ),
                  },
                  t.title,
                ),
                t.description &&
                  a.createElement(
                    "span",
                    {
                      className:
                        "mt-0.5 line-clamp-2 block text-xs text-muted-foreground",
                    },
                    t.description,
                  ),
                a.createElement(
                  "time",
                  {
                    dateTime: new Date(t.createdAt).toISOString(),
                    title: new Date(t.createdAt).toLocaleString(),
                    className: "mt-1 block text-xs text-muted-foreground/80",
                  },
                  (function (e) {
                    const t =
                        e -
                        (arguments.length > 1 && void 0 !== arguments[1]
                          ? arguments[1]
                          : Date.now()),
                      r = new Intl.RelativeTimeFormat(void 0, {
                        numeric: "auto",
                      });
                    for (const [e, a] of Jt)
                      if (Math.abs(t) >= a)
                        return r.format(Math.round(t / a), e);
                    return "just now";
                  })(t.createdAt, r),
                ),
              ),
            ),
            p = E(
              "flex w-full items-start gap-3 py-3 pl-4 pr-20 text-left outline-none transition-colors",
              "hover:bg-white/5 focus-visible:bg-white/5",
              u && "bg-brand-soft/60",
            );
          return a.createElement(
            "li",
            { className: "group relative" },
            t.href
              ? a.createElement(
                  s.N_,
                  {
                    to: t.href,
                    className: p,
                    onClick: () => {
                      (l(t.id), n?.());
                    },
                  },
                  f,
                )
              : a.createElement(
                  "button",
                  { type: "button", className: p, onClick: () => l(t.id) },
                  f,
                ),
            u &&
              a.createElement("span", {
                "aria-hidden": "true",
                className:
                  "pointer-events-none absolute right-4 top-4 h-2 w-2 rounded-full bg-brand-fg group-focus-within:opacity-0 group-hover:opacity-0",
              }),
            a.createElement(
              "div",
              {
                className:
                  "absolute right-2 top-2 flex gap-0.5 opacity-0 transition-opacity focus-within:opacity-100 group-hover:opacity-100 [@media(hover:none)]:opacity-100",
              },
              a.createElement(
                Kt,
                {
                  label: u ? "Mark as read" : "Mark as unread",
                  onClick: () => (u ? l(t.id) : o(t.id)),
                },
                u ? a.createElement(Pt.A, null) : a.createElement(Ht.A, null),
              ),
              a.createElement(
                Kt,
                { label: "Remove notification", onClick: () => i(t.id) },
                a.createElement(Ye.A, null),
              ),
            ),
          );
        }
        function Kt(e) {
          let { label: t, onClick: r, children: n } = e;
          return a.createElement(
            "button",
            {
              type: "button",
              onClick: r,
              "aria-label": t,
              title: t,
              className:
                "rounded-md p-1.5 text-muted-foreground outline-none transition-colors hover:bg-white/10 hover:text-foreground focus-visible:ring-[3px] focus-visible:ring-brand-fg/40 [&_svg]:h-4 [&_svg]:w-4",
            },
            n,
          );
        }
        const Yt = [
          { value: "all", label: "All" },
          { value: "unread", label: "Unread" },
        ];
        function Qt() {
          const [e, t] = (0, a.useState)(!1),
            [r, n] = (0, a.useState)("all"),
            { notifications: l, unreadCount: o, markAllRead: i } = qt(),
            c = "unread" === r ? l.filter((e) => !e.read) : l;
          return a.createElement(
            Lt,
            { open: e, onOpenChange: t },
            a.createElement(
              Dt,
              { asChild: !0 },
              a.createElement(
                k,
                {
                  variant: "ghost",
                  size: "icon",
                  className: "relative h-9 w-9 rounded-full",
                  "aria-label":
                    o > 0 ? `Notifications, ${o} unread` : "Notifications",
                },
                a.createElement(dt.A, { className: "h-5 w-5" }),
                o > 0 &&
                  a.createElement(
                    "span",
                    {
                      "aria-hidden": "true",
                      className:
                        "absolute -right-0.5 -top-0.5 flex h-[18px] min-w-[18px] items-center justify-center rounded-full bg-brand-strong px-1 text-[10px] font-semibold leading-none text-white ring-2 ring-background",
                    },
                    o > 9 ? "9+" : o,
                  ),
              ),
            ),
            a.createElement(
              Ot,
              {
                align: "end",
                sideOffset: 8,
                collisionPadding: 16,
                className:
                  "w-[min(24rem,calc(100vw-2rem))] overflow-hidden p-0",
              },
              a.createElement(
                "div",
                {
                  className:
                    "flex items-center justify-between gap-3 border-b border-border px-4 py-3",
                },
                a.createElement(
                  "div",
                  { className: "flex items-center gap-2" },
                  a.createElement(
                    "h2",
                    { className: "text-sm font-semibold" },
                    "Notifications",
                  ),
                  o > 0 &&
                    a.createElement(
                      "span",
                      {
                        className:
                          "rounded-full bg-brand-soft px-2 py-0.5 text-xs font-medium text-brand-fg",
                      },
                      o,
                      " new",
                    ),
                ),
                a.createElement(
                  "button",
                  {
                    type: "button",
                    onClick: i,
                    disabled: 0 === o,
                    className:
                      "inline-flex items-center gap-1 rounded-md px-2 py-1 text-xs font-medium text-brand-fg outline-none transition-colors hover:bg-brand-soft focus-visible:ring-[3px] focus-visible:ring-brand-fg/40 disabled:pointer-events-none disabled:opacity-50",
                  },
                  a.createElement(At.A, { className: "h-3.5 w-3.5" }),
                  "Mark all as read",
                ),
              ),
              a.createElement(
                "div",
                {
                  role: "group",
                  "aria-label": "Filter notifications",
                  className: "flex gap-1 border-b border-border px-3 py-2",
                },
                Yt.map((e) =>
                  a.createElement(
                    "button",
                    {
                      key: e.value,
                      type: "button",
                      "aria-pressed": r === e.value,
                      onClick: () => n(e.value),
                      className: E(
                        "rounded-md px-2.5 py-1 text-xs font-medium outline-none transition-colors focus-visible:ring-[3px] focus-visible:ring-brand-fg/40",
                        r === e.value
                          ? "bg-white/10 text-foreground"
                          : "text-muted-foreground hover:text-foreground",
                      ),
                    },
                    e.label,
                  ),
                ),
              ),
              a.createElement(
                "div",
                { className: "max-h-[min(24rem,60vh)] overflow-y-auto" },
                a.createElement(Zt, {
                  items: c,
                  onNavigate: () => t(!1),
                  emptyTitle:
                    "unread" === r ? "No unread notifications" : void 0,
                }),
              ),
              a.createElement(
                "div",
                { className: "border-t border-border p-2" },
                a.createElement(
                  s.N_,
                  {
                    to: "/notifications",
                    onClick: () => t(!1),
                    className:
                      "block rounded-md px-3 py-2 text-center text-sm font-medium text-brand-fg outline-none transition-colors hover:bg-brand-soft focus-visible:ring-[3px] focus-visible:ring-brand-fg/40",
                  },
                  "View all notifications",
                ),
              ),
            ),
          );
        }
        var Xt = r(1805),
          er = r(6220),
          tr = r(7849),
          rr = r(7298),
          ar = r(7774);
        const nr = [
          { label: "home", to: "/", icon: Xt.A },
          { label: "time-planner", to: "/time-planner", icon: er.A },
          { label: "project-track", to: "/project-track", icon: tr.A },
          { label: "todo-list", to: "/todo-list", icon: rr.A },
          { label: "nec-doc", to: "/nec-doc", icon: ar.A, adminOnly: !0 },
          {
            label: "dev-res-admin",
            to: "/dev-res-admin",
            icon: ar.A,
            adminOnly: !0,
          },
        ];
        function lr(e) {
          return nr.filter((t) => e || !t.adminOnly);
        }
        function or(e) {
          let { className: t } = e;
          return a.createElement("img", {
            src: "assets/logo no bg.svg",
            alt: "Logo",
            className: "h-12 w-12 shrink-0",
          });
        }
        function sr() {
          const [e, t] = (0, a.useState)(!1),
            r = (0, s.Zp)(),
            { user: n, isAdmin: l, logout: o } = Ge(),
            i = lr(l),
            c =
              [n?.firstName, n?.lastName].filter(Boolean).join(" ") ||
              n?.username ||
              "Guest",
            d =
              c
                .split(/\s+/)
                .map((e) => e[0])
                .join("")
                .slice(0, 2)
                .toUpperCase() || "?";
          function m() {
            (t(!1),
              o(),
              Te.info("You've been signed out"),
              r("/login", { replace: !0 }));
          }
          return a.createElement(
            "nav",
            {
              role: "navigation",
              "aria-label": "Primary",
              className:
                "sticky top-0 z-40 w-full border-b border-border bg-background/80 backdrop-blur-md",
            },
            a.createElement(
              "div",
              {
                className:
                  "mx-auto flex w-full max-w-7xl items-center justify-between gap-3 px-4 py-2.5 md:px-6 lg:px-8",
              },
              a.createElement(
                s.N_,
                {
                  to: "/",
                  className: "flex min-w-0 items-center gap-2.5",
                  "aria-label": "Ashtro Planner",
                },
                a.createElement(or, null),
                a.createElement(
                  "span",
                  {
                    className:
                      "truncate font-display text-lg font-semibold tracking-tight text-brand-gradient",
                  },
                  "Ashtro Planner",
                ),
              ),
              a.createElement(
                "ul",
                { className: "hidden items-center gap-1 lg:flex" },
                i.map((e) =>
                  a.createElement(
                    "li",
                    { key: e.label },
                    a.createElement(
                      s.k2,
                      {
                        to: e.to,
                        end: !0,
                        className: (e) => {
                          let { isActive: t } = e;
                          return E(
                            "inline-flex items-center rounded-md px-3 py-2 text-sm capitalize text-muted-foreground transition-colors",
                            "hover:text-foreground",
                            t && "bg-white/10 font-medium text-glow",
                          );
                        },
                      },
                      e.label,
                    ),
                  ),
                ),
              ),
              a.createElement(
                "div",
                { className: "flex shrink-0 items-center gap-2" },
                a.createElement(Qt, null),
                a.createElement(
                  gt,
                  null,
                  a.createElement(
                    bt,
                    { asChild: !0 },
                    a.createElement(
                      k,
                      {
                        variant: "ghost",
                        size: "icon",
                        className: "h-9 w-9 rounded-full",
                        "aria-label": "Open profile menu",
                      },
                      a.createElement(
                        "span",
                        {
                          className:
                            "flex h-8 w-8 items-center justify-center rounded-full bg-brand-strong text-xs font-semibold text-white",
                        },
                        d,
                      ),
                    ),
                  ),
                  a.createElement(
                    ht,
                    { align: "end", className: "w-56" },
                    a.createElement(
                      "div",
                      {
                        className:
                          "flex flex-col px-2 py-1.5 text-sm font-medium",
                      },
                      a.createElement("span", { className: "truncate" }, c),
                      a.createElement(
                        "span",
                        {
                          className:
                            "truncate text-xs font-normal text-muted-foreground",
                        },
                        n?.email,
                      ),
                    ),
                    a.createElement(yt, null),
                    a.createElement(
                      xt,
                      {
                        className: "gap-2",
                        onClick: () => r("/notifications"),
                      },
                      a.createElement(dt.A, {
                        className: "h-4 w-4 text-muted-foreground",
                      }),
                      "Notifications",
                    ),
                    a.createElement(yt, null),
                    a.createElement(
                      xt,
                      { className: "gap-2", onClick: m },
                      a.createElement(mt.A, {
                        className: "h-4 w-4 text-muted-foreground",
                      }),
                      "Sign out",
                    ),
                  ),
                ),
                a.createElement(
                  Nt,
                  { open: e, onOpenChange: t },
                  a.createElement(
                    wt,
                    { asChild: !0 },
                    a.createElement(
                      k,
                      {
                        variant: "outline",
                        size: "icon",
                        className: "h-9 w-9 lg:hidden",
                        "aria-label": "Open menu",
                      },
                      a.createElement(ut.A, { className: "h-5 w-5" }),
                    ),
                  ),
                  a.createElement(
                    kt,
                    { side: "left", className: "w-[18rem] gap-0 p-0" },
                    a.createElement(
                      Ct,
                      { className: "sr-only" },
                      "Navigation menu",
                    ),
                    a.createElement(
                      St,
                      { className: "sr-only" },
                      "Site navigation links",
                    ),
                    a.createElement(
                      "div",
                      { className: "border-b border-border px-4 pb-3 pt-4" },
                      a.createElement(
                        "div",
                        { className: "flex items-center gap-2" },
                        a.createElement(or, null),
                        a.createElement(
                          "span",
                          {
                            className:
                              "font-display text-base font-semibold tracking-tight",
                          },
                          "Ashtro Planner",
                        ),
                      ),
                    ),
                    a.createElement(
                      "div",
                      { className: "flex flex-col gap-1 p-2" },
                      i.map((e) =>
                        a.createElement(
                          s.k2,
                          {
                            key: e.label,
                            to: e.to,
                            end: !0,
                            className: (e) => {
                              let { isActive: t } = e;
                              return E(
                                "flex items-center gap-3 rounded-md px-3 py-2 text-sm capitalize transition-colors",
                                t
                                  ? "bg-brand-gradient text-white"
                                  : "text-muted-foreground hover:bg-secondary hover:text-foreground",
                              );
                            },
                            onClick: () => t(!1),
                          },
                          a.createElement(e.icon, {
                            className: "h-4 w-4 shrink-0",
                          }),
                          e.label,
                        ),
                      ),
                    ),
                    a.createElement(
                      "div",
                      { className: "mt-auto border-t border-border p-2" },
                      a.createElement(
                        "button",
                        {
                          type: "button",
                          onClick: m,
                          className:
                            "flex w-full items-center gap-3 rounded-md px-3 py-2 text-sm text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground",
                        },
                        a.createElement(mt.A, {
                          className: "h-4 w-4 shrink-0",
                        }),
                        "Sign out",
                      ),
                    ),
                  ),
                ),
              ),
            ),
            a.createElement("div", {
              className: "h-[2px] w-full bg-brand-gradient-accent",
            }),
          );
        }
        var ir = r(6110);
        const cr = function () {
            return a.createElement(
              "aside",
              {
                className:
                  "relative hidden overflow-hidden border-r border-border bg-card lg:flex lg:flex-col lg:justify-between lg:p-8",
              },
              a.createElement(
                "div",
                { className: "pointer-events-none absolute inset-0 -z-10" },
                a.createElement("div", {
                  className:
                    "animate-aurora absolute -left-24 -top-24 size-72 rounded-full bg-glow/25 blur-3xl",
                }),
                a.createElement("div", {
                  className:
                    "animate-aurora absolute -bottom-28 -right-16 size-80 rounded-full bg-accent/15 blur-3xl",
                  style: { animationDelay: "-6s" },
                }),
                a.createElement("div", {
                  className:
                    "animate-aurora absolute left-1/3 top-1/2 size-64 rounded-full bg-primary/25 blur-3xl",
                  style: { animationDelay: "-3s" },
                }),
              ),
              a.createElement(
                "div",
                { className: "animate-fade-up flex items-center gap-3" },
                a.createElement(
                  "span",
                  {
                    className:
                      "animate-glow-pulse flex size-11 items-center justify-center rounded-xl border border-glow/40 bg-badge",
                  },
                  a.createElement(ir.A, {
                    className: "size-5 text-badge-foreground",
                  }),
                ),
                a.createElement(
                  "div",
                  { className: "flex flex-col leading-tight" },
                  a.createElement(
                    "span",
                    {
                      className:
                        "font-display text-lg font-semibold tracking-tight text-foreground",
                    },
                    "Ashtro Dev",
                  ),
                  a.createElement(
                    "span",
                    { className: "text-xs text-accent" },
                    "Aim Driven Tech",
                  ),
                ),
              ),
              a.createElement(
                "div",
                {
                  className: "animate-fade-up max-w-md",
                  style: { animationDelay: "0.1s" },
                },
                a.createElement(
                  "span",
                  {
                    className:
                      "inline-flex items-center rounded-full border border-glow/30 bg-badge px-3 py-1 text-[11px] font-medium uppercase tracking-widest text-badge-foreground",
                  },
                  "Build your idea",
                ),
                a.createElement(
                  "h2",
                  {
                    className:
                      "mt-5 text-balance font-display text-3xl font-bold leading-tight text-foreground",
                  },
                  "Turning your vision into reality.",
                ),
                a.createElement(
                  "p",
                  {
                    className:
                      "mt-4 text-pretty leading-relaxed text-muted-foreground",
                  },
                  "One secure sign-in for every Ashtro Dev tool.",
                ),
              ),
              a.createElement(
                "div",
                {
                  className:
                    "animate-fade-up flex items-center gap-4 text-sm text-muted-foreground",
                  style: { animationDelay: "0.2s" },
                },
                a.createElement(
                  "div",
                  { className: "flex -space-x-2" },
                  ["#4fd1c5", "#6b8fa3", "#7a2938"].map((e) =>
                    a.createElement("span", {
                      key: e,
                      className: "size-8 rounded-full border-2 border-card",
                      style: { backgroundColor: e },
                      "aria-hidden": "true",
                    }),
                  ),
                ),
                a.createElement(
                  "span",
                  null,
                  "Trusted by developers worldwide",
                ),
              ),
            );
          },
          dr = function (e) {
            let { children: t } = e;
            return a.createElement(
              "main",
              {
                className:
                  "relative flex min-h-svh items-center justify-center overflow-hidden bg-background p-4 sm:p-6",
              },
              a.createElement(c, {
                hexRadius: 40,
                viewWidth: 1200,
                viewHeight: 800,
              }),
              a.createElement(
                "div",
                { className: "pointer-events-none absolute inset-0 -z-10" },
                a.createElement("div", {
                  className:
                    "animate-aurora absolute -right-24 top-1/4 size-96 rounded-full bg-primary/10 blur-3xl",
                }),
                a.createElement("div", {
                  className:
                    "animate-aurora absolute -left-24 bottom-0 size-80 rounded-full bg-glow/10 blur-3xl",
                  style: { animationDelay: "-5s" },
                }),
              ),
              a.createElement(
                "div",
                {
                  className:
                    "animate-fade-up grid w-full max-w-4xl overflow-hidden rounded-3xl border border-border bg-card shadow-2xl shadow-black/40 lg:grid-cols-2",
                },
                a.createElement(cr, null),
                a.createElement(
                  "section",
                  {
                    className:
                      "flex items-center justify-center px-5 py-8 sm:px-8",
                  },
                  t,
                ),
              ),
            );
          };
        var mr = r(3540),
          ur = r(3160);
        function fr() {
          return (
            (fr = Object.assign
              ? Object.assign.bind()
              : function (e) {
                  for (var t = 1; t < arguments.length; t++) {
                    var r = arguments[t];
                    for (var a in r)
                      ({}).hasOwnProperty.call(r, a) && (e[a] = r[a]);
                  }
                  return e;
                }),
            fr.apply(null, arguments)
          );
        }
        const pr = (0, a.forwardRef)(function (e, t) {
          let {
            label: r,
            icon: n,
            type: l = "text",
            className: o,
            id: s,
            ...i
          } = e;
          const c = (0, a.useId)(),
            d = s ?? c,
            m = "password" === l,
            [u, f] = (0, a.useState)(!1),
            p = m ? (u ? "text" : "password") : l;
          return a.createElement(
            "div",
            { className: "group flex flex-col gap-1.5" },
            a.createElement(
              "label",
              {
                htmlFor: d,
                className:
                  "text-xs font-medium uppercase tracking-wider text-muted-foreground/80",
              },
              r,
            ),
            a.createElement(
              "div",
              { className: "relative" },
              n &&
                a.createElement(
                  "span",
                  {
                    className:
                      "pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground/60 transition-colors group-focus-within:text-accent",
                  },
                  n,
                ),
              a.createElement(
                "input",
                fr(
                  {
                    ref: t,
                    id: d,
                    type: p,
                    className: E(
                      "w-full rounded-lg border border-input bg-secondary/40 py-2.5 text-sm text-foreground placeholder:text-muted-foreground/40",
                      "transition-all duration-200 outline-none",
                      "focus:border-accent/60 focus:bg-secondary/70 focus:ring-2 focus:ring-accent/25",
                      n ? "pl-10" : "pl-3.5",
                      m ? "pr-10" : "pr-3.5",
                      o,
                    ),
                  },
                  i,
                ),
              ),
              m &&
                a.createElement(
                  "button",
                  {
                    type: "button",
                    onClick: () => f((e) => !e),
                    "aria-label": u ? "Hide password" : "Show password",
                    className:
                      "absolute right-2.5 top-1/2 -translate-y-1/2 rounded-md p-1 text-muted-foreground/60 transition-colors hover:text-foreground focus:outline-none focus-visible:ring-2 focus-visible:ring-accent/40",
                  },
                  u
                    ? a.createElement(mr.A, { className: "size-4" })
                    : a.createElement(ur.A, { className: "size-4" }),
                ),
            ),
          );
        });
        function gr() {
          return a.createElement(
            "svg",
            {
              viewBox: "0 0 24 24",
              className: "size-4",
              "aria-hidden": "true",
            },
            a.createElement("path", {
              fill: "#4285F4",
              d: "M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92a5.06 5.06 0 0 1-2.2 3.32v2.77h3.57c2.08-1.92 3.27-4.74 3.27-8.1Z",
            }),
            a.createElement("path", {
              fill: "#34A853",
              d: "M12 23c2.97 0 5.46-.98 7.28-2.65l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84A11 11 0 0 0 12 23Z",
            }),
            a.createElement("path", {
              fill: "#FBBC05",
              d: "M5.84 14.11a6.6 6.6 0 0 1 0-4.22V7.05H2.18a11 11 0 0 0 0 9.9l3.66-2.84Z",
            }),
            a.createElement("path", {
              fill: "#EA4335",
              d: "M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1A11 11 0 0 0 2.18 7.05l3.66 2.84C6.71 7.31 9.14 5.38 12 5.38Z",
            }),
          );
        }
        function br() {
          return a.createElement(
            "svg",
            {
              viewBox: "0 0 24 24",
              className: "size-4",
              "aria-hidden": "true",
            },
            a.createElement("path", {
              fill: "#E24329",
              d: "m12 21.42 3.68-11.33H8.32L12 21.42Z",
            }),
            a.createElement("path", {
              fill: "#FC6D26",
              d: "M12 21.42 8.32 10.09H3.16L12 21.42Z",
            }),
            a.createElement("path", {
              fill: "#FCA326",
              d: "M3.16 10.09 2.04 13.5a.76.76 0 0 0 .28.85L12 21.42 3.16 10.09Z",
            }),
            a.createElement("path", {
              fill: "#E24329",
              d: "M3.16 10.09h5.16L6.1 3.26a.38.38 0 0 0-.72 0L3.16 10.09Z",
            }),
            a.createElement("path", {
              fill: "#FC6D26",
              d: "M12 21.42 15.68 10.09h5.16L12 21.42Z",
            }),
            a.createElement("path", {
              fill: "#FCA326",
              d: "M20.84 10.09 21.96 13.5a.76.76 0 0 1-.28.85L12 21.42l8.84-11.33Z",
            }),
            a.createElement("path", {
              fill: "#E24329",
              d: "M20.84 10.09h-5.16l2.22-6.83a.38.38 0 0 1 .72 0l2.22 6.83Z",
            }),
          );
        }
        function hr() {
          return a.createElement(
            "svg",
            {
              viewBox: "0 0 24 24",
              className: "size-4",
              "aria-hidden": "true",
            },
            a.createElement("path", {
              fill: "#F25022",
              d: "M3 3h8.5v8.5H3V3Z",
            }),
            a.createElement("path", {
              fill: "#7FBA00",
              d: "M12.5 3H21v8.5h-8.5V3Z",
            }),
            a.createElement("path", {
              fill: "#00A4EF",
              d: "M3 12.5h8.5V21H3v-8.5Z",
            }),
            a.createElement("path", {
              fill: "#FFB900",
              d: "M12.5 12.5H21V21h-8.5v-8.5Z",
            }),
          );
        }
        const xr = [
          { name: "Google", icon: a.createElement(gr, null) },
          { name: "GitLab", icon: a.createElement(br, null) },
          { name: "Windows", icon: a.createElement(hr, null) },
        ];
        function yr(e) {
          let { action: t } = e;
          return a.createElement(
            "div",
            { className: "grid grid-cols-3 gap-2 sm:gap-3" },
            xr.map((e) =>
              a.createElement(
                "button",
                {
                  key: e.name,
                  type: "button",
                  "aria-label": `${t} with ${e.name}`,
                  className:
                    "group flex min-w-0 items-center justify-center gap-1 rounded-lg border border-input bg-secondary/40 px-2 py-2.5 text-sm font-medium text-foreground transition-all duration-200 hover:-translate-y-0.5 hover:border-glow/50 hover:bg-secondary/70 hover:shadow-[0_8px_24px_-12px_rgba(107,143,163,0.6)] focus:outline-none focus-visible:ring-2 focus-visible:ring-accent/40 sm:gap-2 sm:px-3",
                },
                e.icon,
                a.createElement(
                  "span",
                  { className: "hidden sm:inline" },
                  e.name,
                ),
              ),
            ),
          );
        }
        const Er = function (e) {
          let { children: t } = e;
          return a.createElement(
            "div",
            { className: "my-6 flex items-center gap-4" },
            a.createElement("span", { className: "h-px flex-1 bg-border" }),
            a.createElement(
              "span",
              {
                className:
                  "text-xs uppercase tracking-widest text-muted-foreground/60",
              },
              t,
            ),
            a.createElement("span", { className: "h-px flex-1 bg-border" }),
          );
        };
        var vr = r(8686),
          Nr = r(7078),
          wr = r(8656);
        const kr = function () {
            const [e, t] = (0, a.useState)(!1),
              [r, n] = (0, a.useState)(""),
              { login: l } = Ge(),
              o = (0, s.Zp)();
            return a.createElement(
              "div",
              { className: "w-full max-w-md" },
              a.createElement(
                "div",
                { className: "animate-fade-up" },
                a.createElement(
                  "span",
                  {
                    className:
                      "inline-flex items-center rounded-full border border-glow/30 bg-badge px-3 py-1 text-[11px] font-medium uppercase tracking-widest text-badge-foreground",
                  },
                  "Welcome back",
                ),
                a.createElement(
                  "h1",
                  {
                    className:
                      "mt-4 text-balance font-display text-3xl font-bold tracking-tight text-foreground",
                  },
                  "Sign in to your account",
                ),
                a.createElement(
                  "p",
                  { className: "mt-2 leading-relaxed text-muted-foreground" },
                  "Don't have an account?",
                  " ",
                  a.createElement(
                    s.N_,
                    {
                      to: "/signup",
                      className:
                        "font-medium text-accent underline-offset-4 hover:underline",
                    },
                    "Create one",
                  ),
                ),
                a.createElement(
                  "p",
                  {
                    className:
                      "mt-3 rounded-lg border border-glow/20 bg-secondary/40 px-3 py-2 text-xs text-muted-foreground/80",
                  },
                  "Demo credentials — ",
                  "demo@ashtro.dev",
                  " /",
                  " ",
                  "Demo@123",
                ),
              ),
              a.createElement(
                "div",
                {
                  className: "animate-fade-up mt-8",
                  style: { animationDelay: "0.08s" },
                },
                a.createElement(yr, { action: "Sign in" }),
              ),
              a.createElement(
                "div",
                {
                  className: "animate-fade-up",
                  style: { animationDelay: "0.14s" },
                },
                a.createElement(Er, null, "or continue with"),
              ),
              a.createElement(
                "form",
                {
                  onSubmit: function (e) {
                    (e.preventDefault(), n(""));
                    const r = new FormData(e.currentTarget),
                      a = r.get("identifier")?.toString() ?? "",
                      s = r.get("password")?.toString() ?? "";
                    (t(!0),
                      setTimeout(async () => {
                        const e = await l(a, s);
                        (t(!1),
                          e.success ? o("/", { replace: !0 }) : n(e.error));
                      }, 800));
                  },
                  className: "animate-fade-up flex flex-col gap-4",
                  style: { animationDelay: "0.2s" },
                },
                a.createElement(pr, {
                  label: "Username or email",
                  name: "identifier",
                  placeholder: "jane.doe or jane@company.com",
                  autoComplete: "username",
                  icon: a.createElement(vr.A, { className: "size-4" }),
                  required: !0,
                }),
                a.createElement(
                  "div",
                  { className: "flex flex-col gap-1.5" },
                  a.createElement(pr, {
                    label: "Password",
                    name: "password",
                    type: "password",
                    placeholder: "••••••••",
                    autoComplete: "current-password",
                    icon: a.createElement(Nr.A, { className: "size-4" }),
                    required: !0,
                  }),
                  a.createElement(
                    "div",
                    { className: "flex items-center justify-between pt-1" },
                    a.createElement(
                      "label",
                      {
                        className:
                          "flex cursor-pointer items-center gap-2 text-sm text-muted-foreground",
                      },
                      a.createElement("input", {
                        type: "checkbox",
                        className:
                          "size-4 rounded border-input bg-secondary/40 accent-accent",
                      }),
                      "Remember me",
                    ),
                    a.createElement(
                      s.N_,
                      {
                        to: "#",
                        className:
                          "text-sm text-accent underline-offset-4 hover:underline",
                      },
                      "Forgot password?",
                    ),
                  ),
                ),
                r &&
                  a.createElement(
                    "p",
                    { className: "text-sm text-destructive", role: "alert" },
                    r,
                  ),
                a.createElement(
                  k,
                  {
                    type: "submit",
                    disabled: e,
                    className:
                      "mt-2 h-11 w-full bg-primary text-primary-foreground shadow-[0_10px_30px_-12px_rgba(122,41,56,0.9)] transition-transform hover:-translate-y-0.5 hover:bg-primary/90",
                  },
                  e
                    ? a.createElement(
                        a.Fragment,
                        null,
                        a.createElement(It.A, {
                          className: "size-4 animate-spin",
                        }),
                        " Signing in…",
                      )
                    : "Sign in",
                ),
              ),
              a.createElement(
                "p",
                {
                  className:
                    "animate-fade-up mt-6 flex items-center justify-center gap-1.5 text-xs text-muted-foreground/70",
                  style: { animationDelay: "0.26s" },
                },
                a.createElement(wr.A, { className: "size-3.5" }),
                "Protected by Ashtro Dev single sign-on",
              ),
            );
          },
          Cr = function () {
            return a.createElement(dr, null, a.createElement(kr, null));
          };
        var Sr = r(9869),
          Ar = r(6017);
        function Mr() {
          const [e, t] = (0, a.useState)(!1),
            [r, n] = (0, a.useState)(""),
            [l, o] = (0, a.useState)(""),
            [i, c] = (0, a.useState)(""),
            d = i.length > 0 && l !== i,
            { signup: m } = Ge(),
            u = (0, s.Zp)();
          return a.createElement(
            "div",
            { className: "w-full max-w-md" },
            a.createElement(
              "div",
              { className: "animate-fade-up" },
              a.createElement(
                "span",
                {
                  className:
                    "inline-flex items-center rounded-full border border-glow/30 bg-badge px-3 py-1 text-[11px] font-medium uppercase tracking-widest text-badge-foreground",
                },
                "Get started",
              ),
              a.createElement(
                "h1",
                {
                  className:
                    "mt-4 text-balance font-display text-3xl font-bold tracking-tight text-foreground",
                },
                "Create your account",
              ),
              a.createElement(
                "p",
                { className: "mt-2 leading-relaxed text-muted-foreground" },
                "Already have an account?",
                " ",
                a.createElement(
                  s.N_,
                  {
                    to: "/login",
                    className:
                      "font-medium text-accent underline-offset-4 hover:underline",
                  },
                  "Sign in",
                ),
              ),
            ),
            a.createElement(
              "div",
              {
                className: "animate-fade-up mt-8",
                style: { animationDelay: "0.08s" },
              },
              a.createElement(yr, { action: "Sign up" }),
            ),
            a.createElement(
              "div",
              {
                className: "animate-fade-up",
                style: { animationDelay: "0.14s" },
              },
              a.createElement(Er, null, "or sign up with email"),
            ),
            a.createElement(
              "form",
              {
                onSubmit: function (e) {
                  if ((e.preventDefault(), n(""), d)) return;
                  const r = new FormData(e.currentTarget),
                    a = {
                      firstName: r.get("firstName")?.toString() ?? "",
                      lastName: r.get("lastName")?.toString() ?? "",
                      email: r.get("email")?.toString() ?? "",
                      phone: r.get("phone")?.toString() ?? "",
                      password: l,
                    };
                  (t(!0),
                    setTimeout(() => {
                      const e = m(a);
                      (t(!1), e.success ? u("/", { replace: !0 }) : n(e.error));
                    }, 800));
                },
                className: "animate-fade-up flex flex-col gap-4",
                style: { animationDelay: "0.2s" },
              },
              a.createElement(
                "div",
                { className: "grid grid-cols-1 gap-4 sm:grid-cols-2" },
                a.createElement(pr, {
                  label: "First name",
                  name: "firstName",
                  placeholder: "Jane",
                  autoComplete: "given-name",
                  icon: a.createElement(vr.A, { className: "size-4" }),
                  required: !0,
                }),
                a.createElement(pr, {
                  label: "Last name",
                  name: "lastName",
                  placeholder: "Doe",
                  autoComplete: "family-name",
                  required: !0,
                }),
              ),
              a.createElement(pr, {
                label: "Email",
                name: "email",
                type: "email",
                placeholder: "jane@company.com",
                autoComplete: "email",
                icon: a.createElement(wr.A, { className: "size-4" }),
                required: !0,
              }),
              a.createElement(pr, {
                label: "Phone",
                name: "phone",
                type: "tel",
                placeholder: "+1 (555) 000-0000",
                autoComplete: "tel",
                icon: a.createElement(Sr.A, { className: "size-4" }),
                required: !0,
              }),
              a.createElement(pr, {
                label: "Password",
                name: "password",
                type: "password",
                placeholder: "••••••••",
                autoComplete: "new-password",
                icon: a.createElement(Nr.A, { className: "size-4" }),
                value: l,
                onChange: (e) => o(e.target.value),
                required: !0,
              }),
              a.createElement(
                "div",
                { className: "flex flex-col gap-1" },
                a.createElement(pr, {
                  label: "Confirm password",
                  name: "confirmPassword",
                  type: "password",
                  placeholder: "••••••••",
                  autoComplete: "new-password",
                  icon: a.createElement(Ar.A, { className: "size-4" }),
                  value: i,
                  onChange: (e) => c(e.target.value),
                  "aria-invalid": d,
                  required: !0,
                }),
                d &&
                  a.createElement(
                    "span",
                    { className: "text-xs text-destructive" },
                    "Passwords don't match.",
                  ),
              ),
              r &&
                a.createElement(
                  "p",
                  { className: "text-sm text-destructive", role: "alert" },
                  r,
                ),
              a.createElement(
                k,
                {
                  type: "submit",
                  disabled: e || d,
                  className:
                    "mt-2 h-11 w-full bg-primary text-primary-foreground shadow-[0_10px_30px_-12px_rgba(122,41,56,0.9)] transition-transform hover:-translate-y-0.5 hover:bg-primary/90",
                },
                e
                  ? a.createElement(
                      a.Fragment,
                      null,
                      a.createElement(It.A, {
                        className: "size-4 animate-spin",
                      }),
                      " Creating account…",
                    )
                  : "Create account",
              ),
              a.createElement(
                "p",
                {
                  className:
                    "text-center text-xs leading-relaxed text-muted-foreground/70",
                },
                "By creating an account you agree to our",
                " ",
                a.createElement(
                  s.N_,
                  {
                    to: "#",
                    className: "text-accent underline-offset-4 hover:underline",
                  },
                  "Terms",
                ),
                " ",
                "and",
                " ",
                a.createElement(
                  s.N_,
                  {
                    to: "#",
                    className: "text-accent underline-offset-4 hover:underline",
                  },
                  "Privacy Policy",
                ),
                ".",
              ),
            ),
          );
        }
        function Tr() {
          return a.createElement(dr, null, a.createElement(Mr, null));
        }
        var Lr = r(5892),
          Dr = r(2708);
        const Or = new Set(["completed", "done"]),
          jr = (e) => Or.has(String(e.status || "").toLowerCase()),
          Pr = function (e) {
            let { onEditTask: t } = e;
            const {
                getAllTasks: r,
                addTask: n,
                updateTask: l,
                deleteTask: o,
              } = Ke(),
              s = (0, a.useMemo)(() => r?.() || [], [r]),
              i = (0, a.useMemo)(
                () =>
                  j.map((e) => {
                    const t = s.filter((t) => t.category === e.id),
                      r = t.filter(jr).length,
                      a = t.length ? Math.round((r / t.length) * 100) : 0;
                    return { category: e, tasks: t, completed: r, progress: a };
                  }),
                [s],
              ),
              [m, u] = (0, a.useState)(() => i[0]?.category.id ?? null),
              f = i.find((e) => e.category.id === m) ?? i[0],
              [g, h] = (0, a.useState)(null),
              [x, y] = (0, a.useState)(null),
              v = (0, a.useMemo)(
                () =>
                  f
                    ? [...f.tasks].sort(
                        (e, t) =>
                          (e.date ? (0, p.H)(e.date).getTime() : 0) +
                          36e5 * (e.startHour || 0) -
                          ((t.date ? (0, p.H)(t.date).getTime() : 0) +
                            36e5 * (t.startHour || 0)),
                      )
                    : [],
                [f],
              ),
              N = () => h(null);
            return a.createElement(
              "section",
              { id: "projects", className: "min-h-full bg-[#000000]" },
              a.createElement(c, {
                hexRadius: 60,
                viewWidth: 900,
                viewHeight: 600,
              }),
              a.createElement(
                "div",
                {
                  className:
                    "container mx-auto px-3 pb-6 sm:px-4 sm:pb-8 md:px-6",
                },
                a.createElement(
                  "div",
                  {
                    className:
                      "overflow-hidden rounded-xl border border-border bg-card",
                  },
                  a.createElement(
                    "div",
                    {
                      className:
                        "flex flex-wrap items-center justify-between gap-3 border-b border-border bg-muted/30 px-4 py-3",
                    },
                    a.createElement(
                      "div",
                      { className: "flex items-center gap-2" },
                      a.createElement(tr.A, {
                        className: "h-5 w-5 text-muted-foreground",
                      }),
                      a.createElement(
                        "div",
                        null,
                        a.createElement(
                          "h3",
                          { className: "font-semibold text-card-foreground" },
                          "Project Planner",
                        ),
                        a.createElement(
                          "p",
                          { className: "text-sm text-muted-foreground" },
                          i.length,
                          " projects",
                        ),
                      ),
                    ),
                  ),
                  a.createElement(
                    "div",
                    {
                      className:
                        "grid min-w-0 grid-cols-1 lg:grid-cols-[minmax(220px,280px)_minmax(0,1fr)]",
                    },
                    a.createElement(
                      "div",
                      {
                        className:
                          "max-h-[35vh] overflow-y-auto border-r border-border/50 p-3 lg:max-h-[calc(100dvh-12rem)]",
                      },
                      a.createElement(
                        "div",
                        { className: "space-y-2" },
                        i.map((e) => {
                          let {
                            category: t,
                            tasks: r,
                            completed: n,
                            progress: l,
                          } = e;
                          const o = t.id === f?.category.id;
                          return a.createElement(
                            "button",
                            {
                              type: "button",
                              key: t.id,
                              onClick: () => u(t.id),
                              className: E(
                                "w-full rounded-lg border border-border/60 p-3 text-left transition-colors hover:bg-secondary/40",
                                o && "border-primary/50 bg-primary/10",
                              ),
                            },
                            a.createElement(
                              "div",
                              { className: "flex items-center gap-2" },
                              a.createElement("span", {
                                className: E(
                                  "h-2.5 w-2.5 flex-shrink-0 rounded-full",
                                  t?.solidBgColor || "",
                                ),
                              }),
                              a.createElement(
                                "span",
                                {
                                  className:
                                    "truncate text-sm font-medium text-card-foreground",
                                },
                                t.label,
                              ),
                            ),
                            a.createElement(
                              "div",
                              {
                                className:
                                  "mt-2 flex items-center justify-between text-xs text-muted-foreground",
                              },
                              a.createElement(
                                "span",
                                null,
                                n,
                                "/",
                                r.length,
                                " done",
                              ),
                              a.createElement("span", null, l, "%"),
                            ),
                            a.createElement(
                              "div",
                              {
                                className:
                                  "mt-1.5 h-1.5 w-full overflow-hidden rounded-full bg-muted/40",
                              },
                              a.createElement("div", {
                                className: E(
                                  "h-full rounded-full",
                                  t?.solidBgColor || "",
                                ),
                                style: { width: `${l}%` },
                              }),
                            ),
                          );
                        }),
                      ),
                    ),
                    a.createElement(
                      "div",
                      { className: "flex flex-col" },
                      f
                        ? a.createElement(
                            a.Fragment,
                            null,
                            a.createElement(
                              "div",
                              {
                                className:
                                  "flex flex-wrap items-center justify-between gap-3 border-b border-border/50 px-4 py-3",
                              },
                              a.createElement(
                                "div",
                                { className: "flex items-center gap-2" },
                                a.createElement("span", {
                                  className: E(
                                    "h-3 w-3 flex-shrink-0 rounded-full",
                                    f.category?.solidBgColor || "",
                                  ),
                                }),
                                a.createElement(
                                  "div",
                                  null,
                                  a.createElement(
                                    "h4",
                                    {
                                      className:
                                        "font-medium text-card-foreground",
                                    },
                                    f.category.label,
                                  ),
                                  a.createElement(
                                    "p",
                                    {
                                      className:
                                        "text-sm text-muted-foreground",
                                    },
                                    f.completed,
                                    "/",
                                    f.tasks.length,
                                    " tasks complete •",
                                    " ",
                                    f.progress,
                                    "%",
                                  ),
                                ),
                              ),
                              a.createElement(
                                k,
                                {
                                  size: "sm",
                                  onClick: () => {
                                    h({
                                      task: null,
                                      category: f?.category.id,
                                      date: (0, d.GP)(new Date(), "yyyy-MM-dd"),
                                    });
                                  },
                                },
                                a.createElement(b.A, {
                                  className: "mr-2 h-4 w-4",
                                }),
                                "Add task",
                              ),
                            ),
                            a.createElement(
                              "div",
                              {
                                className:
                                  "max-h-[calc(100dvh-17rem)] overflow-y-auto",
                              },
                              0 === v.length &&
                                a.createElement(
                                  "div",
                                  {
                                    className:
                                      "p-6 text-center text-sm text-muted-foreground",
                                  },
                                  "No tasks under this project yet.",
                                ),
                              v.map((e) => {
                                const [r, n] = T(e),
                                  l = x === e.id,
                                  s = jr(e);
                                return a.createElement(
                                  "div",
                                  {
                                    key: e.id,
                                    className:
                                      "group flex items-center gap-3 border-b border-border/50 px-4 py-2.5 last:border-0 hover:bg-secondary/30",
                                  },
                                  a.createElement(
                                    "div",
                                    { className: "min-w-0 flex-1" },
                                    a.createElement(
                                      "p",
                                      {
                                        className: E(
                                          "truncate text-sm font-medium text-card-foreground",
                                          s &&
                                            "text-muted-foreground line-through",
                                        ),
                                      },
                                      e.name,
                                    ),
                                    a.createElement(
                                      "p",
                                      {
                                        className:
                                          "truncate text-xs text-muted-foreground",
                                      },
                                      e.date &&
                                        `${(0, d.GP)((0, p.H)(e.date), "MMM d, yyyy")} • `,
                                      D(r),
                                      " – ",
                                      D(n),
                                      e.priority && ` • ${e.priority} priority`,
                                    ),
                                  ),
                                  e.status &&
                                    a.createElement(
                                      "span",
                                      {
                                        className:
                                          "hidden flex-shrink-0 rounded-full border border-border bg-secondary/40 px-2 py-0.5 text-xs capitalize text-muted-foreground sm:inline-block",
                                      },
                                      e.status,
                                    ),
                                  a.createElement(
                                    "div",
                                    {
                                      className:
                                        "flex flex-shrink-0 items-center gap-1 opacity-100 transition-opacity xl:opacity-0 xl:group-hover:opacity-100",
                                    },
                                    a.createElement(
                                      "button",
                                      {
                                        type: "button",
                                        onClick: () =>
                                          ((e) => {
                                            if (t) return t(e);
                                            h({ task: e, hour: e.startHour });
                                          })(e),
                                        "aria-label": `Edit ${e.name}`,
                                        className:
                                          "flex h-7 w-7 items-center justify-center rounded-md text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground",
                                      },
                                      a.createElement(Lr.A, {
                                        className: "h-3.5 w-3.5",
                                      }),
                                    ),
                                    a.createElement(
                                      "button",
                                      {
                                        type: "button",
                                        onClick: () => {
                                          return (
                                            (t = e.id),
                                            void (x === t
                                              ? (o(t), y(null))
                                              : y(t))
                                          );
                                          var t;
                                        },
                                        onBlur: () => y(null),
                                        "aria-label": l
                                          ? `Confirm delete ${e.name}`
                                          : `Delete ${e.name}`,
                                        className: E(
                                          "flex h-7 w-7 items-center justify-center rounded-md transition-colors",
                                          l
                                            ? "bg-destructive/20 text-destructive"
                                            : "text-muted-foreground hover:bg-secondary hover:text-foreground",
                                        ),
                                      },
                                      a.createElement(Dr.A, {
                                        className: "h-3.5 w-3.5",
                                      }),
                                    ),
                                  ),
                                );
                              }),
                            ),
                          )
                        : a.createElement(
                            "div",
                            {
                              className:
                                "p-6 text-center text-sm text-muted-foreground",
                            },
                            "No projects available.",
                          ),
                    ),
                  ),
                ),
              ),
              a.createElement(nt, {
                open: Boolean(g),
                task: g?.task ?? null,
                defaultHour: g?.hour,
                defaultCategory: g?.category,
                defaultDate: g?.date,
                existingTasks: f?.tasks ?? [],
                onClose: N,
                onSubmit: (e) => {
                  if (g?.task) l(g.task.id, e);
                  else {
                    const t = e.date || g?.date;
                    n(t, { ...e, category: g?.category });
                  }
                  N();
                },
                onDelete: (e) => {
                  (o(e), N());
                },
              }),
            );
          };
        var Hr = r(250),
          _r = r(7677),
          Br = r(1436),
          zr = r(5731),
          $r = r(4718),
          Ir = r(8309),
          Rr = r(7235),
          Fr = r(2102),
          Ur = r(5107);
        function Gr() {
          return (
            (Gr = Object.assign
              ? Object.assign.bind()
              : function (e) {
                  for (var t = 1; t < arguments.length; t++) {
                    var r = arguments[t];
                    for (var a in r)
                      ({}).hasOwnProperty.call(r, a) && (e[a] = r[a]);
                  }
                  return e;
                }),
            Gr.apply(null, arguments)
          );
        }
        const Wr = {
          default: "bg-primary text-primary-foreground",
          secondary: "bg-secondary text-secondary-foreground",
          outline: "border border-border text-foreground",
          destructive: "bg-destructive text-white",
        };
        function qr(e) {
          let { variant: t = "default", className: r, ...n } = e;
          return a.createElement(
            "span",
            Gr(
              {
                className: E(
                  "inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium transition-colors",
                  Wr[t] || Wr.default,
                  r,
                ),
              },
              n,
            ),
          );
        }
        function Jr() {
          return (
            (Jr = Object.assign
              ? Object.assign.bind()
              : function (e) {
                  for (var t = 1; t < arguments.length; t++) {
                    var r = arguments[t];
                    for (var a in r)
                      ({}).hasOwnProperty.call(r, a) && (e[a] = r[a]);
                  }
                  return e;
                }),
            Jr.apply(null, arguments)
          );
        }
        const Zr = (0, a.createContext)(null);
        function Vr(e) {
          let { open: t, onOpenChange: r, children: n } = e;
          return a.createElement(
            Zr.Provider,
            { value: { open: t, onOpenChange: r } },
            n,
          );
        }
        function Kr(e) {
          let { asChild: t, children: r, ...n } = e;
          const { open: l, onOpenChange: o } = (0, a.useContext)(Zr),
            s = (e) => {
              (r.props?.onClick?.(e), n.onClick?.(e), o?.(!l));
            };
          return t
            ? (0, a.cloneElement)(r, { ...n, onClick: s })
            : a.createElement(
                "button",
                Jr({ type: "button" }, n, { onClick: s }),
                r,
              );
        }
        function Yr(e) {
          let { children: t } = e;
          const { open: r } = (0, a.useContext)(Zr);
          return r ? a.createElement(a.Fragment, null, t) : null;
        }
        var Qr = r(3627),
          Xr = r(4979);
        function ea() {
          return (
            (ea = Object.assign
              ? Object.assign.bind()
              : function (e) {
                  for (var t = 1; t < arguments.length; t++) {
                    var r = arguments[t];
                    for (var a in r)
                      ({}).hasOwnProperty.call(r, a) && (e[a] = r[a]);
                  }
                  return e;
                }),
            ea.apply(null, arguments)
          );
        }
        function ta(e) {
          let { task: t, onEdit: r, isDraggable: n = !0 } = e;
          const [l, o] = (0, a.useState)(!1),
            {
              updateTask: s,
              deleteTask: i,
              deleteTaskSeries: c,
              getSeriesTasks: d,
            } = Ke(),
            m = H(t.category),
            u = (function (e) {
              if (!e) return _.medium;
              const t = String(e).trim().toLowerCase();
              return (
                _[t] || {
                  label: t.charAt(0).toUpperCase() + t.slice(1),
                  color: "text-slate-300",
                  bgColor: "bg-slate-500/20",
                }
              );
            })(t.priority),
            {
              attributes: f,
              listeners: p,
              setNodeRef: g,
              transform: b,
              transition: h,
              isDragging: x,
            } = (0, Qr.gl)({ id: t.id, disabled: !n }),
            y = { transform: Xr.Ks.Transform.toString(b), transition: h },
            v = (e) => {
              s(t.id, { status: e });
            };
          return a.createElement(
            "div",
            {
              ref: g,
              style: y,
              className: E(
                "task-card group relative rounded-xl border border-border bg-card p-4 transition-all",
                x && "opacity-50 shadow-2xl",
                "completed" === t.status && "opacity-60",
              ),
            },
            a.createElement(
              "div",
              { className: "flex items-start gap-3" },
              n &&
                a.createElement(
                  "button",
                  ea({}, f, p, {
                    className:
                      "mt-1 cursor-grab opacity-100 transition-opacity touch-none xl:opacity-0 xl:group-hover:opacity-100",
                  }),
                  a.createElement(Br.A, {
                    className: "h-5 w-5 text-muted-foreground",
                  }),
                ),
              a.createElement(
                "button",
                {
                  onClick: () => {
                    const e =
                      "pending" === t.status
                        ? "ongoing"
                        : "ongoing" === t.status
                          ? "completed"
                          : "pending";
                    v(e);
                  },
                  className: E(
                    "mt-1 flex h-5 w-5 items-center justify-center rounded-full border-2 transition-colors",
                    "completed" === t.status
                      ? "border-emerald-500 bg-emerald-500 text-white"
                      : "ongoing" === t.status
                        ? "border-amber-500 bg-amber-500/20"
                        : "border-muted-foreground/50 hover:border-primary",
                  ),
                },
                "completed" === t.status &&
                  a.createElement(Pt.A, { className: "h-3 w-3" }),
                "ongoing" === t.status &&
                  a.createElement(zr.A, {
                    className: "h-2.5 w-2.5 fill-amber-500 text-amber-500",
                  }),
              ),
              a.createElement(
                "div",
                { className: "flex-1 min-w-0" },
                a.createElement(
                  "div",
                  { className: "flex items-start justify-between gap-2" },
                  a.createElement(
                    "div",
                    { className: "flex-1 min-w-0" },
                    a.createElement(
                      "h4",
                      {
                        className: E(
                          "font-medium text-card-foreground truncate",
                          "completed" === t.status && "line-through",
                        ),
                      },
                      t.name,
                    ),
                    t.description &&
                      a.createElement(
                        "p",
                        {
                          className:
                            "mt-1 text-sm text-muted-foreground line-clamp-1",
                        },
                        t.description,
                      ),
                  ),
                  a.createElement(
                    gt,
                    null,
                    a.createElement(
                      bt,
                      { asChild: !0 },
                      a.createElement(
                        k,
                        {
                          variant: "ghost",
                          size: "icon",
                          className:
                            "h-8 w-8 opacity-100 transition-opacity xl:opacity-0 xl:group-hover:opacity-100",
                        },
                        a.createElement($r.A, { className: "h-4 w-4" }),
                      ),
                    ),
                    a.createElement(
                      ht,
                      { align: "end" },
                      a.createElement(
                        xt,
                        { onClick: () => r(t) },
                        a.createElement(Lr.A, { className: "mr-2 h-4 w-4" }),
                        "Edit",
                      ),
                      a.createElement(
                        xt,
                        { onClick: () => r(t, { copy: !0 }) },
                        a.createElement(et.A, { className: "mr-2 h-4 w-4" }),
                        "Duplicate",
                      ),
                      a.createElement(yt, null),
                      a.createElement(
                        xt,
                        { onClick: () => v("pending") },
                        a.createElement(Ir.A, { className: "mr-2 h-4 w-4" }),
                        "Mark as Pending",
                      ),
                      a.createElement(
                        xt,
                        { onClick: () => v("ongoing") },
                        a.createElement(zr.A, { className: "mr-2 h-4 w-4" }),
                        "Mark as Ongoing",
                      ),
                      a.createElement(
                        xt,
                        { onClick: () => v("completed") },
                        a.createElement(Pt.A, { className: "mr-2 h-4 w-4" }),
                        "Mark as Completed",
                      ),
                      a.createElement(yt, null),
                      a.createElement(
                        xt,
                        {
                          onClick: () => i(t.id),
                          className: "text-destructive",
                        },
                        a.createElement(Dr.A, { className: "mr-2 h-4 w-4" }),
                        "Delete",
                      ),
                      t.recurrenceId &&
                        a.createElement(
                          xt,
                          {
                            onClick: () => {
                              const e = d(t.recurrenceId).length;
                              window.confirm(
                                `Delete all ${e} task${1 === e ? "" : "s"} in this recurring series? This can't be undone.`,
                              ) && c(t.recurrenceId);
                            },
                            className: "text-destructive",
                          },
                          a.createElement(Qe.A, { className: "mr-2 h-4 w-4" }),
                          "Delete all recurring",
                        ),
                    ),
                  ),
                ),
                a.createElement(
                  "div",
                  { className: "mt-3 flex flex-wrap items-center gap-2" },
                  void 0 !== t.ticketId &&
                    null !== t.ticketId &&
                    a.createElement(
                      qr,
                      {
                        variant: "outline",
                        className:
                          "text-xs font-mono text-muted-foreground border-border/60",
                      },
                      "#",
                      t.ticketId,
                    ),
                  a.createElement(
                    qr,
                    {
                      variant: "secondary",
                      className: E("text-xs", m?.bgColor, m?.color),
                    },
                    m?.name || "Other",
                  ),
                  a.createElement(
                    qr,
                    {
                      variant: "secondary",
                      className: E("text-xs", u?.bgColor, u?.color),
                    },
                    u?.label || "Medium",
                  ),
                  t.recurrenceId &&
                    a.createElement(
                      qr,
                      {
                        variant: "outline",
                        className:
                          "gap-1 text-xs text-muted-foreground border-border/60",
                      },
                      a.createElement(Qe.A, { className: "h-3 w-3" }),
                      Q(t.recurrence) || "Recurring",
                    ),
                  a.createElement(
                    "div",
                    {
                      className:
                        "flex items-center gap-1 text-xs text-muted-foreground",
                    },
                    a.createElement(Rr.A, { className: "h-3 w-3" }),
                    a.createElement(
                      "span",
                      null,
                      D(t.startHour),
                      " -",
                      " ",
                      D(t.startHour + t.duration),
                    ),
                  ),
                ),
                t.notes &&
                  a.createElement(
                    Vr,
                    { open: l, onOpenChange: o },
                    a.createElement(
                      Kr,
                      { asChild: !0 },
                      a.createElement(
                        k,
                        {
                          variant: "ghost",
                          size: "sm",
                          className:
                            "mt-2 h-auto p-0 text-xs text-muted-foreground hover:text-foreground",
                        },
                        l
                          ? a.createElement(
                              a.Fragment,
                              null,
                              a.createElement(Fr.A, {
                                className: "mr-1 h-3 w-3",
                              }),
                              "Hide notes",
                            )
                          : a.createElement(
                              a.Fragment,
                              null,
                              a.createElement(Ur.A, {
                                className: "mr-1 h-3 w-3",
                              }),
                              "Show notes",
                            ),
                      ),
                    ),
                    a.createElement(
                      Yr,
                      null,
                      a.createElement(
                        "div",
                        {
                          className:
                            "mt-2 rounded-lg bg-muted/50 p-3 text-sm text-muted-foreground",
                        },
                        t.notes,
                      ),
                    ),
                  ),
              ),
            ),
            a.createElement("div", {
              className: E(
                "absolute left-0 top-4 bottom-4 w-1 rounded-full",
                m?.solidBgColor || "",
              ),
            }),
          );
        }
        const ra = new Set(["completed", "done"]),
          aa = (e) => ra.has(String(e.status || "").toLowerCase()),
          na = function (e) {
            let { onEditTask: t, onAddTask: r } = e;
            const {
                selectedDate: n,
                setSelectedDate: l,
                getTasksForDate: o,
                addTask: s,
                updateTask: i,
                deleteTask: u,
              } = Ke(),
              g = (0, d.GP)(n, "yyyy-MM-dd"),
              h = (0, f.r)(n, new Date()),
              [x, y] = (0, a.useState)(null),
              E = (0, a.useMemo)(() => o(g), [o, g]),
              v = (0, a.useMemo)(
                () =>
                  [...E].sort((e, t) => {
                    const r = aa(e) ? 1 : 0,
                      a = aa(t) ? 1 : 0;
                    return r !== a ? r - a : e.startHour - t.startHour;
                  }),
                [E],
              ),
              N = E.filter(aa).length,
              w = (e, r) => {
                if (t) return t(e, r);
                y({ task: e, hour: e.startHour, copy: r?.copy });
              },
              C = () => y(null);
            return a.createElement(
              "section",
              { id: "todo", className: "min-h-full bg-[#000000]" },
              a.createElement(c, {
                hexRadius: 60,
                viewWidth: 900,
                viewHeight: 600,
              }),
              a.createElement(
                "div",
                {
                  className:
                    "container mx-auto px-3 pb-6 sm:px-4 sm:pb-8 md:px-6",
                },
                a.createElement(
                  "div",
                  {
                    className:
                      "overflow-hidden rounded-xl border border-border bg-card",
                  },
                  a.createElement(
                    "div",
                    {
                      className:
                        "flex flex-wrap items-center justify-between gap-3 border-b border-border bg-muted/30 px-4 py-3",
                    },
                    a.createElement(
                      "div",
                      null,
                      a.createElement(
                        "h3",
                        { className: "font-semibold text-card-foreground" },
                        "To-Do List",
                      ),
                      a.createElement(
                        "p",
                        { className: "text-sm text-muted-foreground" },
                        (0, d.GP)(n, "EEEE, MMMM d"),
                        " • ",
                        N,
                        "/",
                        E.length,
                        " done",
                      ),
                    ),
                    a.createElement(
                      "div",
                      { className: "flex items-center gap-2" },
                      a.createElement(
                        "button",
                        {
                          type: "button",
                          onClick: () => l((e) => (0, m.e)(e, 1)),
                          "aria-label": "Previous day",
                          className:
                            "flex h-8 w-8 items-center justify-center rounded-lg border border-border text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground",
                        },
                        a.createElement(Hr.A, { className: "h-4 w-4" }),
                      ),
                      a.createElement("input", {
                        type: "date",
                        value: g,
                        onChange: (e) => {
                          e.target.value && l((0, p.H)(e.target.value));
                        },
                        className:
                          "h-8 rounded-lg border border-border bg-secondary/40 px-2 text-sm text-foreground [color-scheme:dark] focus:outline-none focus-visible:ring-2 focus-visible:ring-accent/40",
                      }),
                      a.createElement(
                        "button",
                        {
                          type: "button",
                          onClick: () => l((e) => (0, G.f)(e, 1)),
                          "aria-label": "Next day",
                          className:
                            "flex h-8 w-8 items-center justify-center rounded-lg border border-border text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground",
                        },
                        a.createElement(_r.A, { className: "h-4 w-4" }),
                      ),
                      !h &&
                        a.createElement(
                          k,
                          {
                            variant: "ghost",
                            size: "sm",
                            onClick: () => l(new Date()),
                          },
                          "Today",
                        ),
                    ),
                    a.createElement(
                      k,
                      {
                        size: "sm",
                        onClick: () => {
                          if (r) return r(new Date().getHours());
                          y({ task: null, hour: new Date().getHours() });
                        },
                      },
                      a.createElement(b.A, { className: "mr-2 h-4 w-4" }),
                      "Add task",
                    ),
                  ),
                  E.length > 0 &&
                    a.createElement(
                      "div",
                      { className: "h-1 w-full bg-muted/30" },
                      a.createElement("div", {
                        className: "h-full bg-primary transition-all",
                        style: {
                          width: `${Math.round((N / E.length) * 100)}%`,
                        },
                      }),
                    ),
                  a.createElement(
                    "div",
                    {
                      className:
                        "max-h-[calc(100dvh-13rem)] overflow-y-auto sm:max-h-[calc(100dvh-15rem)]",
                    },
                    0 === v.length &&
                      a.createElement(
                        "div",
                        {
                          className:
                            "p-6 text-center text-sm text-muted-foreground",
                        },
                        "Nothing on the list for this day. Add a task to get started.",
                      ),
                    a.createElement(
                      "div",
                      { className: "space-y-2 p-3 sm:p-4" },
                      v.map((e) =>
                        a.createElement(ta, {
                          key: e.id,
                          task: e,
                          onEdit: w,
                          isDraggable: !1,
                        }),
                      ),
                    ),
                  ),
                ),
              ),
              a.createElement(nt, {
                open: Boolean(x),
                task: x?.task ?? null,
                defaultHour: x?.hour,
                defaultDate: g,
                existingTasks: E,
                onClose: C,
                onSubmit: (e) => {
                  (x?.task ? i(x.task.id, e) : s(e.date || g, e), C());
                },
                copy: x?.copy,
                onDelete: (e) => {
                  (u(e), C());
                },
              }),
            );
          };
        var la = r(2307),
          oa = r(3128),
          sa = r(3375);
        const ia = function (e) {
          let { onEditTask: t, onAddTask: r } = e;
          const {
              selectedDate: n,
              setSelectedDate: l,
              getTasksForDate: o,
              moveTask: s,
              addTask: i,
              updateTask: u,
              deleteTask: g,
            } = Ke(),
            h = (0, d.GP)(n, "yyyy-MM-dd"),
            x = (0, f.r)(n, new Date()),
            [y, v] = (0, a.useState)(null),
            N = (e) => {
              if (r) return r(e);
              v({ task: null, hour: e });
            },
            w = (e, r) => {
              if (t) return t(e, r);
              v({ task: e, hour: e.startHour, copy: r?.copy });
            },
            C = () => v(null),
            S = (0, sa.FR)(
              (0, sa.MS)(sa.AN, { activationConstraint: { distance: 8 } }),
              (0, sa.MS)(sa.uN),
            ),
            T = (0, a.useMemo)(() => o(h), [o, h]),
            O = (0, a.useMemo)(() => {
              const e = {};
              return (
                A.forEach((t) => {
                  let { index: r } = t;
                  e[r] = T.filter(
                    (e) => Math.round(4 * Number(e.startHour || 0)) === r,
                  );
                }),
                e
              );
            }, [T]),
            j = (0, a.useMemo)(() => {
              const e = new Map();
              return (
                T.forEach((t) => {
                  const [r, a] = M(t);
                  for (let n = r; n < a; n++)
                    e.has(n) || e.set(n, { task: t, isStart: n === r });
                }),
                e
              );
            }, [T]),
            P =
              4 * new Date().getHours() +
              Math.floor(new Date().getMinutes() / 15);
          return a.createElement(
            "section",
            { id: "home", className: "min-h-full bg-[#000000]" },
            a.createElement(c, {
              hexRadius: 60,
              viewWidth: 900,
              viewHeight: 600,
            }),
            a.createElement(
              sa.Mp,
              {
                sensors: S,
                collisionDetection: sa.fp,
                onDragEnd: (e) => {
                  const { active: t, over: r } = e;
                  if (!r) return;
                  const a = t.id,
                    n = parseInt(r.id, 10);
                  if (isNaN(n)) return;
                  const l = T.find((e) => e.id === a);
                  if (!l) return;
                  const o = { ...l, startHour: n / 4 };
                  T.some((e) => e.id !== a && L(o, e)) || s(a, n / 4);
                },
              },
              a.createElement(
                "div",
                {
                  className:
                    "container mx-auto px-3 pb-6 sm:px-4 sm:pb-8 md:px-6",
                },
                a.createElement(
                  "div",
                  {
                    className:
                      "overflow-hidden rounded-xl border border-border bg-card",
                  },
                  a.createElement(
                    "div",
                    {
                      className:
                        "flex flex-wrap items-center justify-between gap-3 border-b border-border bg-muted/30 px-4 py-3",
                    },
                    a.createElement(
                      "div",
                      null,
                      a.createElement(
                        "h3",
                        { className: "font-semibold text-card-foreground" },
                        "Daily Timeline",
                      ),
                      a.createElement(
                        "p",
                        { className: "text-sm text-muted-foreground" },
                        (0, d.GP)(n, "EEEE, MMMM d"),
                        " • ",
                        T.length,
                        " tasks scheduled",
                      ),
                    ),
                    a.createElement(
                      "div",
                      {
                        className:
                          "flex flex-wrap items-center justify-end gap-2 sm:flex-nowrap",
                      },
                      a.createElement(
                        "button",
                        {
                          type: "button",
                          onClick: () => l((e) => (0, m.e)(e, 1)),
                          "aria-label": "Previous day",
                          className:
                            "flex h-8 w-8 items-center justify-center rounded-lg border border-border text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground",
                        },
                        a.createElement(Hr.A, { className: "h-4 w-4" }),
                      ),
                      a.createElement("input", {
                        type: "date",
                        value: h,
                        onChange: (e) => {
                          e.target.value && l((0, p.H)(e.target.value));
                        },
                        className:
                          "h-8 rounded-lg border border-border bg-secondary/40 px-2 text-sm text-foreground [color-scheme:dark] focus:outline-none focus-visible:ring-2 focus-visible:ring-accent/40",
                      }),
                      a.createElement(
                        "button",
                        {
                          type: "button",
                          onClick: () => l((e) => (0, G.f)(e, 1)),
                          "aria-label": "Next day",
                          className:
                            "flex h-8 w-8 items-center justify-center rounded-lg border border-border text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground",
                        },
                        a.createElement(_r.A, { className: "h-4 w-4" }),
                      ),
                      !x &&
                        a.createElement(
                          k,
                          {
                            variant: "ghost",
                            size: "sm",
                            onClick: () => l(new Date()),
                          },
                          "Today",
                        ),
                    ),
                    a.createElement(
                      k,
                      {
                        size: "sm",
                        onClick: () =>
                          N(
                            ((e) => {
                              for (let t = 0; t < A.length; t++) {
                                const r = (e + t) % A.length;
                                if (!j.has(r)) return A[r].time;
                              }
                              return A[e]?.time ?? 9;
                            })(P),
                          ),
                      },
                      a.createElement(b.A, { className: "mr-2 h-4 w-4" }),
                      "Add task",
                    ),
                  ),
                  a.createElement(
                    "div",
                    {
                      className:
                        "max-h-[calc(100dvh-13rem)] overflow-y-auto sm:max-h-[calc(100dvh-15rem)]",
                    },
                    A.map((e) => {
                      let { time: t, index: r } = e;
                      const n = O[r] || [],
                        l = j.get(r),
                        o = l && !l.isStart,
                        s =
                          P === r && (0, d.GP)(new Date(), "yyyy-MM-dd") === h;
                      return a.createElement(
                        "div",
                        {
                          key: r,
                          id: r.toString(),
                          className: E(
                            "group relative flex border-b border-border/50 last:border-0",
                            s && "bg-primary/5",
                          ),
                        },
                        a.createElement(
                          "div",
                          {
                            className: E(
                              "w-20 flex-shrink-0 border-r border-border/50 p-2 text-right",
                              s && "text-primary font-medium",
                            ),
                          },
                          a.createElement(
                            "span",
                            { className: "text-xs sm:text-sm" },
                            D(t),
                          ),
                        ),
                        s &&
                          a.createElement(
                            "div",
                            {
                              className:
                                "absolute left-20 right-0 top-1/2 -translate-y-1/2 pointer-events-none",
                            },
                            a.createElement(
                              "div",
                              { className: "flex items-center" },
                              a.createElement("div", {
                                className: "h-2 w-2 rounded-full bg-primary",
                              }),
                              a.createElement("div", {
                                className: "h-px flex-1 bg-primary",
                              }),
                            ),
                          ),
                        a.createElement(
                          "div",
                          {
                            className:
                              "min-h-[56px] flex-1 p-2 sm:min-h-[64px] sm:p-3",
                          },
                          a.createElement(
                            Qr.gB,
                            { items: n.map((e) => e.id), strategy: Qr._G },
                            a.createElement(
                              "div",
                              { className: "space-y-2" },
                              n.map((e) =>
                                a.createElement(ta, {
                                  key: e.id,
                                  task: e,
                                  onEdit: w,
                                }),
                              ),
                            ),
                          ),
                          0 === n.length &&
                            o &&
                            a.createElement(
                              "div",
                              {
                                className:
                                  "flex h-8 items-center gap-2 rounded-lg border border-dashed border-border/60 bg-muted/20 px-3 text-xs text-muted-foreground",
                              },
                              a.createElement("span", {
                                className: E(
                                  "h-1.5 w-1.5 rounded-full",
                                  H(l.task.category)?.solidBgColor || "",
                                ),
                              }),
                              l.task.name,
                              " continues",
                            ),
                          0 === n.length &&
                            !o &&
                            a.createElement(
                              k,
                              {
                                variant: "ghost",
                                size: "sm",
                                onClick: () => N(t),
                                className:
                                  "h-8 w-full border border-dashed border-border text-muted-foreground opacity-100 transition-opacity hover:text-foreground xl:opacity-0 xl:group-hover:opacity-100",
                              },
                              a.createElement(b.A, {
                                className: "mr-2 h-4 w-4",
                              }),
                              "Add task at ",
                              D(t),
                            ),
                        ),
                      );
                    }),
                  ),
                ),
              ),
              a.createElement(nt, {
                open: Boolean(y),
                task: y?.task ?? null,
                defaultHour: y?.hour,
                defaultDate: h,
                existingTasks: T,
                onClose: C,
                onSubmit: (e) => {
                  (y?.task ? u(y.task.id, e) : i(e.date || h, e), C());
                },
                copy: y?.copy,
                onDelete: (e) => {
                  (g(e), C());
                },
              }),
            ),
          );
        };
        var ca = r(2150),
          da = r(7423),
          ma = r(2528),
          ua = r(2483),
          fa = r(1359),
          pa = r(5855),
          ga = r(2138);
        const ba = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"],
          ha = [
            "January",
            "February",
            "March",
            "April",
            "May",
            "June",
            "July",
            "August",
            "September",
            "October",
            "November",
            "December",
          ],
          xa = function (e) {
            let { onNavigateToTimeline: t } = e;
            const {
                selectedDate: r,
                setSelectedDate: n,
                getTasksForDate: l,
              } = Ke(),
              [o, s] = (0, a.useState)(() => (0, ca.w)(r || new Date())),
              [i, m] = (0, a.useState)(r || new Date()),
              p = (0, a.useMemo)(() => {
                const e = (0, ma.k)((0, ca.w)(o)),
                  t = (0, ua.$)((0, fa.p)(o));
                return (0, u.k)({ start: e, end: t });
              }, [o]),
              g = (0, a.useMemo)(() => {
                const e = {};
                return (
                  p.forEach((t) => {
                    const r = (0, d.GP)(t, "yyyy-MM-dd");
                    e[r] = l(r) || [];
                  }),
                  e
                );
              }, [p, l]),
              b = (0, d.GP)(i, "yyyy-MM-dd"),
              h = g[b] || [],
              x = (e) => {
                (n(e), t && t());
              },
              y = new Date().getFullYear(),
              v = (0, a.useMemo)(
                () => Array.from({ length: 21 }, (e, t) => y - 10 + t),
                [y],
              );
            return a.createElement(
              "section",
              { id: "calendar", className: "min-h-full bg-[#000000]" },
              a.createElement(c, {
                hexRadius: 60,
                viewWidth: 900,
                viewHeight: 600,
              }),
              a.createElement(
                "div",
                {
                  className:
                    "container mx-auto px-3 pb-6 sm:px-4 sm:pb-8 md:px-6",
                },
                a.createElement(
                  "div",
                  {
                    className:
                      "overflow-hidden rounded-xl border border-border bg-card",
                  },
                  a.createElement(
                    "div",
                    {
                      className:
                        "flex flex-wrap items-center justify-between gap-3 border-b border-border bg-muted/30 px-4 py-3",
                    },
                    a.createElement(
                      "div",
                      null,
                      a.createElement(
                        "h3",
                        { className: "font-semibold text-card-foreground" },
                        "Calendar",
                      ),
                      a.createElement(
                        "p",
                        { className: "text-sm text-muted-foreground" },
                        (0, d.GP)(o, "MMMM yyyy"),
                      ),
                    ),
                    a.createElement(
                      "div",
                      {
                        className:
                          "flex flex-wrap items-center justify-end gap-2 sm:flex-nowrap",
                      },
                      a.createElement(
                        "button",
                        {
                          type: "button",
                          onClick: () => s((e) => (0, da.a)(e, 1)),
                          "aria-label": "Previous month",
                          className:
                            "flex h-8 w-8 items-center justify-center rounded-lg border border-border text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground",
                        },
                        a.createElement(Hr.A, { className: "h-4 w-4" }),
                      ),
                      a.createElement(
                        "select",
                        {
                          value: o.getMonth(),
                          onChange: (e) => {
                            const t = Number(e.target.value);
                            s((e) => new Date(e.getFullYear(), t, 1));
                          },
                          className:
                            "h-8 rounded-lg border border-border bg-secondary/40 px-2 text-sm text-foreground [color-scheme:dark] focus:outline-none focus-visible:ring-2 focus-visible:ring-accent/40",
                        },
                        ha.map((e, t) =>
                          a.createElement("option", { key: e, value: t }, e),
                        ),
                      ),
                      a.createElement(
                        "select",
                        {
                          value: o.getFullYear(),
                          onChange: (e) => {
                            const t = Number(e.target.value);
                            s((e) => new Date(t, e.getMonth(), 1));
                          },
                          className:
                            "h-8 rounded-lg border border-border bg-secondary/40 px-2 text-sm text-foreground [color-scheme:dark] focus:outline-none focus-visible:ring-2 focus-visible:ring-accent/40",
                        },
                        v.map((e) =>
                          a.createElement("option", { key: e, value: e }, e),
                        ),
                      ),
                      a.createElement(
                        "button",
                        {
                          type: "button",
                          onClick: () => s((e) => (0, q.P)(e, 1)),
                          "aria-label": "Next month",
                          className:
                            "flex h-8 w-8 items-center justify-center rounded-lg border border-border text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground",
                        },
                        a.createElement(_r.A, { className: "h-4 w-4" }),
                      ),
                      !(0, pa.t)(o, new Date()) &&
                        a.createElement(
                          k,
                          {
                            variant: "ghost",
                            size: "sm",
                            onClick: () => s((0, ca.w)(new Date())),
                          },
                          "This month",
                        ),
                    ),
                  ),
                  a.createElement(
                    "div",
                    {
                      className:
                        "grid min-w-0 grid-cols-1 lg:grid-cols-[minmax(0,1fr)_minmax(260px,320px)]",
                    },
                    a.createElement(
                      "div",
                      { className: "border-r border-border/50" },
                      a.createElement(
                        "div",
                        {
                          className:
                            "grid grid-cols-7 border-b border-border/50",
                        },
                        ba.map((e) =>
                          a.createElement(
                            "div",
                            {
                              key: e,
                              className:
                                "p-2 text-center text-xs font-medium text-muted-foreground",
                            },
                            e,
                          ),
                        ),
                      ),
                      a.createElement(
                        "div",
                        { className: "grid grid-cols-7" },
                        p.map((e) => {
                          const t = (0, d.GP)(e, "yyyy-MM-dd"),
                            r = (0, pa.t)(e, o),
                            n = (0, f.r)(e, i),
                            l = (0, ga.c)(e),
                            { dots: s, overflow: c } = ((e) => {
                              const t = g[e] || [],
                                r = new Set(),
                                a = [];
                              for (const e of t)
                                if (
                                  !r.has(e.category) &&
                                  (r.add(e.category),
                                  a.push(H(e.category)),
                                  a.length >= 4)
                                )
                                  break;
                              return {
                                dots: a,
                                overflow: Math.max(0, t.length - a.length),
                              };
                            })(t),
                            u = s.length > 0;
                          return a.createElement(
                            "button",
                            {
                              type: "button",
                              key: t,
                              onClick: () =>
                                ((e) => {
                                  m(e);
                                })(e),
                              onDoubleClick: () => x(e),
                              title: u
                                ? `${s.length + c} task${s.length + c === 1 ? "" : "s"} • double-click to open timeline`
                                : "Double-click to open timeline",
                              className: E(
                                "group relative flex h-16 min-w-0 flex-col items-start gap-1 border-b border-r border-border/50 p-1.5 text-left transition-colors last:border-r-0 hover:bg-secondary/40 sm:h-24 sm:p-2",
                                !r && "opacity-40",
                                n &&
                                  "bg-primary/10 ring-1 ring-inset ring-primary/40",
                              ),
                            },
                            a.createElement(
                              "span",
                              {
                                className: E(
                                  "flex h-6 w-6 items-center justify-center rounded-full text-xs",
                                  l &&
                                    "bg-primary font-semibold text-primary-foreground",
                                  !l && "text-foreground",
                                ),
                              },
                              (0, d.GP)(e, "d"),
                            ),
                            u &&
                              a.createElement(
                                "div",
                                {
                                  className:
                                    "flex flex-wrap items-center gap-1",
                                },
                                s.map((e, t) =>
                                  a.createElement("span", {
                                    key: t,
                                    className: E(
                                      "h-1.5 w-1.5 rounded-full",
                                      e?.solidBgColor || "",
                                    ),
                                  }),
                                ),
                                c > 0 &&
                                  a.createElement(
                                    "span",
                                    {
                                      className:
                                        "text-[10px] leading-none text-muted-foreground",
                                    },
                                    "+",
                                    c,
                                  ),
                              ),
                          );
                        }),
                      ),
                    ),
                    a.createElement(
                      "div",
                      { className: "flex flex-col" },
                      a.createElement(
                        "div",
                        { className: "border-b border-border/50 px-4 py-3" },
                        a.createElement(
                          "h4",
                          { className: "font-medium text-card-foreground" },
                          (0, d.GP)(i, "EEEE, MMMM d"),
                        ),
                        a.createElement(
                          "p",
                          { className: "text-sm text-muted-foreground" },
                          h.length,
                          " task",
                          1 === h.length ? "" : "s",
                          " scheduled",
                        ),
                      ),
                      a.createElement(
                        "div",
                        {
                          className:
                            "flex-1 space-y-2 overflow-y-auto p-4 lg:max-h-[calc(100dvh-17rem)]",
                        },
                        0 === h.length &&
                          a.createElement(
                            "p",
                            { className: "text-sm text-muted-foreground" },
                            "No tasks for this day.",
                          ),
                        h.map((e) => {
                          const t = H(e.category);
                          return a.createElement(
                            "div",
                            {
                              key: e.id,
                              className:
                                "flex items-center gap-2 rounded-lg border border-border/60 bg-muted/20 px-3 py-2",
                            },
                            a.createElement("span", {
                              className: E(
                                "h-2 w-2 flex-shrink-0 rounded-full",
                                t?.solidBgColor || "",
                              ),
                            }),
                            a.createElement(
                              "div",
                              { className: "min-w-0 flex-1" },
                              a.createElement(
                                "p",
                                {
                                  className:
                                    "truncate text-sm font-medium text-card-foreground",
                                },
                                e.name,
                              ),
                              a.createElement(
                                "p",
                                { className: "text-xs text-muted-foreground" },
                                t.label,
                              ),
                            ),
                          );
                        }),
                      ),
                      a.createElement(
                        "div",
                        { className: "border-t border-border/50 p-3" },
                        a.createElement(
                          k,
                          {
                            size: "sm",
                            className: "w-full",
                            onClick: () => x(i),
                          },
                          "Open in Timeline",
                        ),
                      ),
                    ),
                  ),
                ),
              ),
            );
          };
        var ya = r(6632),
          Ea = r(3241),
          va = r(8645);
        const Na = "all",
          wa = {
            high: "bg-destructive/15 text-destructive border-destructive/30",
            medium: "bg-amber-500/15 text-amber-500 border-amber-500/30",
            low: "bg-emerald-500/15 text-emerald-500 border-emerald-500/30",
          },
          ka = {
            completed:
              "bg-emerald-500/15 text-emerald-500 border-emerald-500/30",
            done: "bg-emerald-500/15 text-emerald-500 border-emerald-500/30",
            "in-progress": "bg-blue-500/15 text-blue-500 border-blue-500/30",
            "in progress": "bg-blue-500/15 text-blue-500 border-blue-500/30",
            pending: "bg-muted text-muted-foreground border-border",
            cancelled:
              "bg-muted text-muted-foreground border-border line-through",
          };
        function Ca(e) {
          let { value: t, styleMap: r } = e;
          if (!t)
            return a.createElement(
              "span",
              { className: "text-xs text-muted-foreground" },
              "—",
            );
          const n = String(t).toLowerCase();
          return a.createElement(
            "span",
            {
              className: E(
                "inline-flex items-center rounded-full border px-2 py-0.5 text-xs font-medium capitalize",
                r[n] || "bg-secondary/40 text-foreground border-border",
              ),
            },
            t,
          );
        }
        const Sa = function (e) {
            let { onEditTask: t, onAddTask: r } = e;
            const {
                getAllTasks: n,
                addTask: l,
                updateTask: o,
                deleteTask: s,
              } = Ke(),
              [i, m] = (0, a.useState)(null),
              [u, f] = (0, a.useState)(null),
              [g, h] = (0, a.useState)(Na),
              [x, y] = (0, a.useState)(Na),
              [v, N] = (0, a.useState)(Na),
              [w, C] = (0, a.useState)(""),
              [S, A] = (0, a.useState)(""),
              [M, L] = (0, a.useState)("asc"),
              O = (0, a.useMemo)(() => n?.() || [], [n]),
              j = (0, a.useMemo)(() => {
                const e = new Map();
                return (
                  O.forEach((t) => {
                    e.has(t.category) || e.set(t.category, H(t.category));
                  }),
                  Array.from(e.entries())
                );
              }, [O]),
              P = (0, a.useMemo)(
                () =>
                  Array.from(new Set(O.map((e) => e.priority).filter(Boolean))),
                [O],
              ),
              _ = (0, a.useMemo)(
                () =>
                  Array.from(new Set(O.map((e) => e.status).filter(Boolean))),
                [O],
              ),
              B = g !== Na || x !== Na || v !== Na || w || S,
              z = (0, a.useMemo)(
                () =>
                  O.filter(
                    (e) =>
                      !(
                        (g !== Na && e.category !== g) ||
                        (x !== Na && e.priority !== x) ||
                        (v !== Na && e.status !== v) ||
                        (w && e.date < w) ||
                        (S && e.date > S)
                      ),
                  ),
                [O, g, x, v, w, S],
              ),
              $ = (0, a.useMemo)(() => {
                const e = z.map((e) => ({
                  task: e,
                  sortKey:
                    (e.date ? (0, p.H)(e.date).getTime() : 0) +
                    36e5 * (e.startHour || 0),
                }));
                return (
                  e.sort((e, t) =>
                    "asc" === M ? e.sortKey - t.sortKey : t.sortKey - e.sortKey,
                  ),
                  e.map((e) => {
                    let { task: t } = e;
                    return t;
                  })
                );
              }, [z, M]),
              I = () => m(null);
            return a.createElement(
              "section",
              { id: "list", className: "min-h-full bg-[#000000]" },
              a.createElement(c, {
                hexRadius: 60,
                viewWidth: 900,
                viewHeight: 600,
              }),
              a.createElement(
                "div",
                {
                  className:
                    "container mx-auto px-3 pb-6 sm:px-4 sm:pb-8 md:px-6",
                },
                a.createElement(
                  "div",
                  {
                    className:
                      "overflow-hidden rounded-xl border border-border bg-card",
                  },
                  a.createElement(
                    "div",
                    {
                      className:
                        "flex flex-wrap items-center justify-between gap-3 border-b border-border bg-muted/30 px-4 py-3",
                    },
                    a.createElement(
                      "div",
                      null,
                      a.createElement(
                        "h3",
                        { className: "font-semibold text-card-foreground" },
                        "All Tasks",
                      ),
                      a.createElement(
                        "p",
                        { className: "text-sm text-muted-foreground" },
                        $.length,
                        " of ",
                        O.length,
                        " tasks",
                      ),
                    ),
                    a.createElement(
                      k,
                      {
                        size: "sm",
                        onClick: () => {
                          if (r) return r();
                          m({
                            task: null,
                            hour: new Date().getHours(),
                            date: (0, d.GP)(new Date(), "yyyy-MM-dd"),
                          });
                        },
                      },
                      a.createElement(b.A, { className: "mr-2 h-4 w-4" }),
                      "Add task",
                    ),
                  ),
                  a.createElement(
                    "div",
                    {
                      className:
                        "flex flex-wrap items-center gap-2 border-b border-border/50 px-4 py-3",
                    },
                    a.createElement(
                      "select",
                      {
                        value: g,
                        onChange: (e) => h(e.target.value),
                        className:
                          "h-8 rounded-lg border border-border bg-secondary/40 px-2 text-sm text-foreground [color-scheme:dark] focus:outline-none focus-visible:ring-2 focus-visible:ring-accent/40",
                      },
                      a.createElement(
                        "option",
                        { value: Na },
                        "All categories",
                      ),
                      j.map((e) => {
                        let [t, r] = e;
                        return a.createElement(
                          "option",
                          { key: t, value: t },
                          r.label,
                        );
                      }),
                    ),
                    a.createElement(
                      "select",
                      {
                        value: x,
                        onChange: (e) => y(e.target.value),
                        className:
                          "h-8 rounded-lg border border-border bg-secondary/40 px-2 text-sm text-foreground capitalize [color-scheme:dark] focus:outline-none focus-visible:ring-2 focus-visible:ring-accent/40",
                      },
                      a.createElement(
                        "option",
                        { value: Na },
                        "All priorities",
                      ),
                      P.map((e) =>
                        a.createElement(
                          "option",
                          { key: e, value: e, className: "capitalize" },
                          e,
                        ),
                      ),
                    ),
                    a.createElement(
                      "select",
                      {
                        value: v,
                        onChange: (e) => N(e.target.value),
                        className:
                          "h-8 rounded-lg border border-border bg-secondary/40 px-2 text-sm text-foreground capitalize [color-scheme:dark] focus:outline-none focus-visible:ring-2 focus-visible:ring-accent/40",
                      },
                      a.createElement("option", { value: Na }, "All statuses"),
                      _.map((e) =>
                        a.createElement(
                          "option",
                          { key: e, value: e, className: "capitalize" },
                          e,
                        ),
                      ),
                    ),
                    a.createElement(
                      "div",
                      { className: "flex items-center gap-1" },
                      a.createElement("input", {
                        type: "date",
                        value: w,
                        onChange: (e) => C(e.target.value),
                        "aria-label": "From date",
                        className:
                          "h-8 rounded-lg border border-border bg-secondary/40 px-2 text-sm text-foreground [color-scheme:dark] focus:outline-none focus-visible:ring-2 focus-visible:ring-accent/40",
                      }),
                      a.createElement(
                        "span",
                        { className: "text-xs text-muted-foreground" },
                        "to",
                      ),
                      a.createElement("input", {
                        type: "date",
                        value: S,
                        onChange: (e) => A(e.target.value),
                        "aria-label": "To date",
                        className:
                          "h-8 rounded-lg border border-border bg-secondary/40 px-2 text-sm text-foreground [color-scheme:dark] focus:outline-none focus-visible:ring-2 focus-visible:ring-accent/40",
                      }),
                    ),
                    a.createElement(
                      "button",
                      {
                        type: "button",
                        onClick: () => L((e) => ("asc" === e ? "desc" : "asc")),
                        className:
                          "flex h-8 items-center gap-1.5 rounded-lg border border-border px-2 text-sm text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground",
                        "aria-label":
                          "Sort by date " +
                          ("asc" === M ? "ascending" : "descending"),
                      },
                      "asc" === M
                        ? a.createElement(ya.A, { className: "h-3.5 w-3.5" })
                        : a.createElement(Ea.A, { className: "h-3.5 w-3.5" }),
                      "Date",
                      a.createElement(va.A, {
                        className: "h-3 w-3 opacity-50",
                      }),
                    ),
                    B &&
                      a.createElement(
                        "button",
                        {
                          type: "button",
                          onClick: () => {
                            (h(Na), y(Na), N(Na), C(""), A(""));
                          },
                          className:
                            "flex h-8 items-center gap-1 rounded-lg px-2 text-sm text-muted-foreground transition-colors hover:text-foreground",
                        },
                        a.createElement(Ye.A, { className: "h-3.5 w-3.5" }),
                        "Clear filters",
                      ),
                  ),
                  a.createElement(
                    "div",
                    {
                      className:
                        "hidden border-b border-border/50 px-4 py-2 text-xs font-medium uppercase tracking-wide text-muted-foreground lg:grid lg:grid-cols-[1fr_10rem_9rem_6.5rem_7rem_5rem]",
                    },
                    a.createElement("span", null, "Title"),
                    a.createElement("span", null, "Date & Time"),
                    a.createElement("span", null, "Category"),
                    a.createElement("span", null, "Priority"),
                    a.createElement("span", null, "Status"),
                    a.createElement(
                      "span",
                      { className: "text-right" },
                      "Actions",
                    ),
                  ),
                  a.createElement(
                    "div",
                    { className: "max-h-[calc(100dvh-17rem)] overflow-y-auto" },
                    0 === $.length &&
                      a.createElement(
                        "div",
                        {
                          className:
                            "p-6 text-center text-sm text-muted-foreground",
                        },
                        0 === O.length
                          ? "No tasks yet."
                          : "No tasks match the current filters.",
                      ),
                    $.map((e) => {
                      const r = H(e.category),
                        [n, l] = T(e),
                        o = u === e.id;
                      return a.createElement(
                        "div",
                        {
                          key: e.id,
                          className:
                            "group grid grid-cols-1 gap-2 border-b border-border/50 px-4 py-3 last:border-0 hover:bg-secondary/30 lg:grid-cols-[1fr_10rem_9rem_6.5rem_7rem_5rem] lg:items-center lg:gap-2",
                        },
                        a.createElement(
                          "div",
                          { className: "flex min-w-0 items-center gap-2" },
                          a.createElement("span", {
                            className: E(
                              "h-2 w-2 flex-shrink-0 rounded-full lg:hidden",
                              r?.solidBgColor || "",
                            ),
                          }),
                          a.createElement(
                            "p",
                            {
                              className:
                                "truncate text-sm font-medium text-card-foreground",
                            },
                            e.name,
                          ),
                        ),
                        a.createElement(
                          "div",
                          { className: "text-sm text-muted-foreground" },
                          e.date &&
                            a.createElement(
                              "span",
                              { className: "mr-1.5" },
                              (0, d.GP)((0, p.H)(e.date), "MMM d, yyyy"),
                            ),
                          a.createElement("span", null, D(n), " – ", D(l)),
                        ),
                        a.createElement(
                          "div",
                          { className: "hidden items-center gap-1.5 lg:flex" },
                          a.createElement("span", {
                            className: E(
                              "h-1.5 w-1.5 flex-shrink-0 rounded-full",
                              r?.solidBgColor || "",
                            ),
                          }),
                          a.createElement(
                            "span",
                            {
                              className:
                                "truncate text-sm text-muted-foreground",
                            },
                            r.label,
                          ),
                        ),
                        a.createElement(
                          "div",
                          null,
                          a.createElement(Ca, {
                            value: e.priority,
                            styleMap: wa,
                          }),
                        ),
                        a.createElement(
                          "div",
                          null,
                          a.createElement(Ca, {
                            value: e.status,
                            styleMap: ka,
                          }),
                        ),
                        a.createElement(
                          "div",
                          {
                            className: "flex items-center gap-1 lg:justify-end",
                          },
                          a.createElement(
                            "button",
                            {
                              type: "button",
                              onClick: () =>
                                ((e) => {
                                  if (t) return t(e);
                                  m({ task: e, hour: e.startHour });
                                })(e),
                              "aria-label": `Edit ${e.name}`,
                              className:
                                "flex h-7 w-7 items-center justify-center rounded-md text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground",
                            },
                            a.createElement(Lr.A, { className: "h-3.5 w-3.5" }),
                          ),
                          a.createElement(
                            "button",
                            {
                              type: "button",
                              onClick: () => {
                                return (
                                  (t = e.id),
                                  void (u === t ? (s(t), f(null)) : f(t))
                                );
                                var t;
                              },
                              onBlur: () => f(null),
                              "aria-label": o
                                ? `Confirm delete ${e.name}`
                                : `Delete ${e.name}`,
                              className: E(
                                "flex h-7 w-7 items-center justify-center rounded-md transition-colors",
                                o
                                  ? "bg-destructive/20 text-destructive"
                                  : "text-muted-foreground hover:bg-secondary hover:text-foreground",
                              ),
                            },
                            a.createElement(Dr.A, { className: "h-3.5 w-3.5" }),
                          ),
                        ),
                      );
                    }),
                  ),
                ),
              ),
              a.createElement(nt, {
                open: Boolean(i),
                task: i?.task ?? null,
                defaultHour: i?.hour,
                defaultDate: i?.date,
                existingTasks: O,
                onClose: I,
                onSubmit: (e) => {
                  (i?.task
                    ? o(i.task.id, e)
                    : null === i?.task && e.date && l(e.date, e),
                    I());
                },
                onDelete: (e) => {
                  (s(e), I());
                },
              }),
            );
          },
          Aa = [
            { id: "timeline", label: "Timeline", icon: Rr.A },
            { id: "calendar", label: "Calendar", icon: la.A },
            { id: "list", label: "List", icon: oa.A },
          ],
          Ma = function () {
            const [e, t] = (0, a.useState)("timeline");
            return a.createElement(
              "div",
              { className: "min-h-full min-w-0 bg-[#000000]" },
              a.createElement(
                "div",
                {
                  className:
                    "sticky top-0 z-10 border-b border-border bg-[#000000]/95 backdrop-blur",
                },
                a.createElement(
                  "div",
                  { className: "container mx-auto px-4 py-3 md:px-6" },
                  a.createElement(
                    "div",
                    {
                      className:
                        "flex w-full items-center gap-1 rounded-xl border border-border bg-card p-1 sm:inline-flex sm:w-auto",
                    },
                    Aa.map((r) => {
                      let { id: n, label: l, icon: o } = r;
                      const s = e === n;
                      return a.createElement(
                        "button",
                        {
                          key: n,
                          type: "button",
                          onClick: () => t(n),
                          "aria-pressed": s,
                          className: E(
                            "flex min-w-0 flex-1 items-center justify-center gap-1 rounded-lg px-2 py-1.5 text-xs font-medium transition-colors sm:flex-none sm:gap-2 sm:px-3 sm:text-sm",
                            s
                              ? "bg-primary text-primary-foreground"
                              : "text-muted-foreground hover:bg-secondary hover:text-foreground",
                          ),
                        },
                        a.createElement(o, { className: "h-4 w-4" }),
                        l,
                      );
                    }),
                  ),
                ),
              ),
              "timeline" === e && a.createElement(ia, null),
              "calendar" === e &&
                a.createElement(xa, {
                  onNavigateToTimeline: () => t("timeline"),
                }),
              "list" === e && a.createElement(Sa, null),
            );
          };
        var Ta = r(6221),
          La = r(4485),
          Da = r(9754),
          Oa = r(131);
        const ja =
            "https://script.google.com/macros/s/AKfycbwpiIoQE77nRCv6AKTJqzfWRWEJj_HxcFd6Y8HCpbYbKksj6Ynub7_DFIV_YsVPj1g5/exec",
          Pa = async (e, t) => {
            if (!e.ok) throw new Error(t);
            let r;
            try {
              r = await e.json();
            } catch {
              throw new Error("Unexpected response from the server.");
            }
            if (r && !Array.isArray(r) && r.error) throw new Error(r.error);
            return r;
          },
          Ha = async (e, t) => {
            const r = await fetch(ja, {
                method: "POST",
                headers: { "Content-Type": "text/plain;charset=utf-8" },
                body: JSON.stringify(e),
              }),
              a = await Pa(r, t);
            if (!1 === a?.success)
              throw new Error(
                "That resource no longer exists in the sheet. Refresh and try again.",
              );
            return a;
          };
        function _a() {
          return (
            (_a = Object.assign
              ? Object.assign.bind()
              : function (e) {
                  for (var t = 1; t < arguments.length; t++) {
                    var r = arguments[t];
                    for (var a in r)
                      ({}).hasOwnProperty.call(r, a) && (e[a] = r[a]);
                  }
                  return e;
                }),
            _a.apply(null, arguments)
          );
        }
        const Ba = "Dev Resource",
          za = (e) =>
            Array.isArray(e)
              ? e.filter(Boolean)
              : String(e ?? "")
                  .split(",")
                  .map((e) => e.trim())
                  .filter(Boolean),
          $a = (e) => {
            try {
              return new URL(e).hostname.replace(/^www\./, "");
            } catch {
              return "";
            }
          },
          Ia = (e) => {
            const t = $a(e);
            if (!t) return e || "Untitled";
            const r = t.split(".")[0];
            return r.charAt(0).toUpperCase() + r.slice(1);
          },
          Ra = (e) =>
            e
              ? new Date(e).toLocaleDateString(void 0, {
                  month: "short",
                  year: "numeric",
                })
              : "",
          Fa = (e, t) => {
            const r = e.resource_timestamp
              ? new Date(e.resource_timestamp).getTime()
              : 0;
            return {
              id: e.resource_url || `row-${e._row ?? t}`,
              title:
                String(e.resource_title || "").trim() || Ia(e.resource_url),
              types: za(e.resource_type),
              subCategories: za(e.resource_sub_category),
              url: e.resource_url || "",
              description: e.resource_desc || "",
              rating: Number(e.resource_rating) || 0,
              addedAt: Number.isNaN(r) ? 0 : r,
            };
          },
          Ua = (e) =>
            e.url && e.types.some((e) => e.toLowerCase() === Ba.toLowerCase()),
          Ga = (e, t) => ({
            resource_title: e.title.trim(),
            resource_type: t,
            resource_sub_category: e.subCategories,
            resource_desc: e.description,
            resource_rating: "" === e.rating ? "" : Number(e.rating),
          }),
          Wa = {
            newest: {
              label: "Newest first",
              fn: (e, t) => t.addedAt - e.addedAt,
            },
            rating: {
              label: "Top rated",
              fn: (e, t) => t.rating - e.rating || t.addedAt - e.addedAt,
            },
            az: {
              label: "A to Z",
              fn: (e, t) => e.title.localeCompare(t.title),
            },
          },
          qa = {
            h1: (e) => {
              let { node: t, children: r, ...n } = e;
              return a.createElement(
                "h1",
                _a(
                  {
                    className:
                      "text-2xl font-display font-semibold text-white mt-6 mb-3 first:mt-0",
                  },
                  n,
                ),
                r,
              );
            },
            h2: (e) => {
              let { node: t, children: r, ...n } = e;
              return a.createElement(
                "h2",
                _a(
                  {
                    className:
                      "text-xl font-display font-semibold text-white mt-6 mb-3 first:mt-0",
                  },
                  n,
                ),
                r,
              );
            },
            h3: (e) => {
              let { node: t, children: r, ...n } = e;
              return a.createElement(
                "h3",
                _a(
                  {
                    className:
                      "text-lg font-display font-semibold text-white mt-5 mb-2 first:mt-0",
                  },
                  n,
                ),
                r,
              );
            },
            h4: (e) => {
              let { node: t, children: r, ...n } = e;
              return a.createElement(
                "h4",
                _a(
                  {
                    className:
                      "text-base font-semibold text-white mt-4 mb-2 first:mt-0",
                  },
                  n,
                ),
                r,
              );
            },
            p: (e) => {
              let { node: t, ...r } = e;
              return a.createElement(
                "p",
                _a({ className: "mb-4 last:mb-0" }, r),
              );
            },
            a: (e) => {
              let { node: t, children: r, ...n } = e;
              return a.createElement(
                "a",
                _a(
                  {
                    target: "_blank",
                    rel: "noopener noreferrer",
                    className:
                      "text-[#8cfcfb] underline underline-offset-2 hover:text-white break-words",
                  },
                  n,
                ),
                r,
              );
            },
            strong: (e) => {
              let { node: t, ...r } = e;
              return a.createElement(
                "strong",
                _a({ className: "font-semibold text-white" }, r),
              );
            },
            em: (e) => {
              let { node: t, ...r } = e;
              return a.createElement("em", _a({ className: "italic" }, r));
            },
            del: (e) => {
              let { node: t, ...r } = e;
              return a.createElement(
                "del",
                _a({ className: "line-through opacity-70" }, r),
              );
            },
            ul: (e) => {
              let { node: t, className: r, ...n } = e;
              return a.createElement(
                "ul",
                _a(
                  {
                    className: r?.includes("contains-task-list")
                      ? "mb-4 space-y-1"
                      : "list-disc pl-6 mb-4 space-y-1 marker:text-[#8cfcfb]",
                  },
                  n,
                ),
              );
            },
            ol: (e) => {
              let { node: t, ...r } = e;
              return a.createElement(
                "ol",
                _a(
                  {
                    className:
                      "list-decimal pl-6 mb-4 space-y-1 marker:text-[#8cfcfb]",
                  },
                  r,
                ),
              );
            },
            li: (e) => {
              let { node: t, ...r } = e;
              return a.createElement("li", _a({ className: "pl-1" }, r));
            },
            input: (e) => {
              let { node: t, ...r } = e;
              return a.createElement(
                "input",
                _a(
                  {
                    className: "mr-2 align-middle accent-[#8cfcfb]",
                    disabled: !0,
                  },
                  r,
                ),
              );
            },
            blockquote: (e) => {
              let { node: t, ...r } = e;
              return a.createElement(
                "blockquote",
                _a(
                  {
                    className:
                      "border-l-4 border-[#8cfcfb]/50 pl-4 my-4 italic text-[#c2ccaa]/90",
                  },
                  r,
                ),
              );
            },
            hr: (e) => {
              let { node: t, ...r } = e;
              return a.createElement(
                "hr",
                _a({ className: "my-6 border-[#c2ccaa]/20" }, r),
              );
            },
            pre: (e) => {
              let { node: t, ...r } = e;
              return a.createElement(
                "pre",
                _a(
                  {
                    className:
                      "mb-4 p-4 rounded-lg bg-black/50 border border-[#c2ccaa]/15 overflow-x-auto text-sm [&>code]:bg-transparent [&>code]:p-0 [&>code]:text-[#e6f7f7]",
                  },
                  r,
                ),
              );
            },
            code: (e) => {
              let { node: t, ...r } = e;
              return a.createElement(
                "code",
                _a(
                  {
                    className:
                      "font-mono text-[0.9em] px-1.5 py-0.5 rounded bg-black/40 text-[#8cfcfb]",
                  },
                  r,
                ),
              );
            },
            table: (e) => {
              let { node: t, ...r } = e;
              return a.createElement(
                "div",
                { className: "mb-4 overflow-x-auto" },
                a.createElement(
                  "table",
                  _a({ className: "w-full text-sm border-collapse" }, r),
                ),
              );
            },
            th: (e) => {
              let { node: t, ...r } = e;
              return a.createElement(
                "th",
                _a(
                  {
                    className:
                      "text-left font-semibold text-white border-b border-[#c2ccaa]/30 px-3 py-2",
                  },
                  r,
                ),
              );
            },
            td: (e) => {
              let { node: t, ...r } = e;
              return a.createElement(
                "td",
                _a({ className: "border-b border-[#c2ccaa]/10 px-3 py-2" }, r),
              );
            },
            img: (e) => {
              let { node: t, alt: r, ...n } = e;
              return a.createElement(
                "img",
                _a(
                  {
                    alt: r || "",
                    loading: "lazy",
                    className: "max-w-full rounded-lg my-4",
                  },
                  n,
                ),
              );
            },
          },
          Ja = (e) => {
            let { children: t } = e;
            return a.createElement(
              Da.oz,
              { remarkPlugins: [Oa.A], components: qa },
              t,
            );
          },
          Za = ["strong", "em", "del", "code"],
          Va = (e) => {
            let { children: t } = e;
            return a.createElement(
              Da.oz,
              {
                remarkPlugins: [Oa.A],
                allowedElements: Za,
                unwrapDisallowed: !0,
                components: {
                  strong: qa.strong,
                  em: qa.em,
                  del: qa.del,
                  code: qa.code,
                },
              },
              t,
            );
          },
          Ka = (e) => {
            let { url: t, title: r } = e;
            const [n, l] = (0, a.useState)(!1),
              o = $a(t);
            return !o || n
              ? a.createElement(
                  "div",
                  {
                    className:
                      "w-11 h-11 shrink-0 rounded-lg bg-black/40 border border-[#c2ccaa]/15 flex items-center justify-center text-lg font-display font-semibold text-[#8cfcfb]",
                  },
                  r.charAt(0).toUpperCase(),
                )
              : a.createElement(
                  "div",
                  {
                    className:
                      "w-11 h-11 shrink-0 rounded-lg bg-black/40 border border-[#c2ccaa]/15 flex items-center justify-center",
                  },
                  a.createElement("img", {
                    src: `https://www.google.com/s2/favicons?domain=${o}&sz=64`,
                    alt: "",
                    width: 24,
                    height: 24,
                    loading: "lazy",
                    onError: () => l(!0),
                    className: "w-6 h-6 rounded-sm",
                  }),
                );
          },
          Ya = (e) => {
            let { active: t, onClick: r, children: n } = e;
            return a.createElement(
              "button",
              {
                type: "button",
                onClick: r,
                "aria-pressed": t,
                className:
                  "px-3.5 py-1.5 rounded-full text-sm border transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#8cfcfb] " +
                  (t
                    ? "bg-[#8cfcfb] text-black border-[#8cfcfb] font-semibold"
                    : "bg-transparent text-[#c2ccaa] border-[#c2ccaa]/25 hover:border-[#8cfcfb]/60 hover:text-white"),
              },
              n,
            );
          },
          Qa = () =>
            a.createElement(
              "div",
              {
                className:
                  "rounded-2xl bg-[#6A0C0B]/60 border border-[#c2ccaa]/10 p-6 animate-pulse",
              },
              a.createElement(
                "div",
                { className: "flex items-center gap-3 mb-5" },
                a.createElement("div", {
                  className: "w-11 h-11 rounded-lg bg-black/30",
                }),
                a.createElement(
                  "div",
                  { className: "flex-1 space-y-2" },
                  a.createElement("div", {
                    className: "h-4 w-2/3 rounded bg-black/30",
                  }),
                  a.createElement("div", {
                    className: "h-3 w-1/3 rounded bg-black/20",
                  }),
                ),
              ),
              a.createElement(
                "div",
                { className: "space-y-2 mb-6" },
                a.createElement("div", {
                  className: "h-3 rounded bg-black/20",
                }),
                a.createElement("div", {
                  className: "h-3 w-5/6 rounded bg-black/20",
                }),
              ),
              a.createElement("div", {
                className: "h-9 rounded-lg bg-black/20",
              }),
            ),
          Xa = (e) => {
            let { className: t = "w-4 h-4" } = e;
            return a.createElement(
              "svg",
              {
                className: `${t} animate-spin`,
                viewBox: "0 0 24 24",
                fill: "none",
                "aria-hidden": "true",
              },
              a.createElement("circle", {
                cx: "12",
                cy: "12",
                r: "10",
                stroke: "currentColor",
                strokeWidth: "3",
                className: "opacity-25",
              }),
              a.createElement("path", {
                d: "M22 12a10 10 0 00-10-10",
                stroke: "currentColor",
                strokeWidth: "3",
                strokeLinecap: "round",
              }),
            );
          },
          en = (e) => {
            let {
              resource: t,
              index: r,
              onOpen: n,
              onEdit: o,
              onDelete: s,
              isDeleting: i = !1,
            } = e;
            const {
                title: c,
                subCategories: d,
                url: m,
                description: u,
                rating: f,
                addedAt: p,
              } = t,
              g = $a(m),
              b = Ra(p);
            return a.createElement(
              l.P.article,
              {
                layout: !0,
                initial: { opacity: 0, y: 16 },
                animate: { opacity: 1, y: 0 },
                exit: { opacity: 0, scale: 0.96 },
                transition: { duration: 0.35, delay: 0.04 * Math.min(r, 8) },
                role: "button",
                tabIndex: 0,
                "aria-haspopup": "dialog",
                "aria-label": `View details for ${c}`,
                onClick: () => n(t),
                onKeyDown: (e) => {
                  e.target === e.currentTarget &&
                    (("Enter" !== e.key && " " !== e.key) ||
                      (e.preventDefault(), n(t)));
                },
                className:
                  "group relative flex flex-col h-full cursor-pointer rounded-2xl bg-gradient-to-b from-[#7a0f0e] to-[#5a0a09] border border-[#c2ccaa]/15 shadow-[0_12px_30px_rgba(0,0,0,0.45)] transition-[border-color,box-shadow] duration-300 hover:border-[#8cfcfb]/40 hover:shadow-[0_18px_40px_rgba(140,252,251,0.12)] focus-within:border-[#8cfcfb]/60 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#8cfcfb]",
              },
              a.createElement(
                "div",
                { className: "p-6 flex flex-col flex-grow" },
                a.createElement(
                  "div",
                  { className: "flex items-start gap-3 mb-4" },
                  a.createElement(Ka, { url: m, title: c }),
                  a.createElement(
                    "div",
                    { className: "min-w-0 flex-1" },
                    a.createElement(
                      "h3",
                      {
                        className:
                          "text-lg font-display font-semibold text-white leading-snug truncate",
                      },
                      c,
                    ),
                    g &&
                      a.createElement(
                        "p",
                        { className: "text-sm text-[#c2ccaa]/70 truncate" },
                        g,
                      ),
                  ),
                  f > 0 &&
                    a.createElement(
                      "span",
                      {
                        className:
                          "shrink-0 inline-flex items-center gap-1 text-sm font-semibold text-[#8cfcfb] bg-black/30 rounded-full px-2.5 py-1",
                        title: `Rating: ${f}`,
                      },
                      a.createElement(
                        "svg",
                        {
                          viewBox: "0 0 20 20",
                          className: "w-3.5 h-3.5 fill-current",
                          "aria-hidden": "true",
                        },
                        a.createElement("path", {
                          d: "M10 1.5l2.6 5.6 6.1.7-4.5 4.2 1.2 6L10 15l-5.4 3 1.2-6L1.3 7.8l6.1-.7L10 1.5z",
                        }),
                      ),
                      f,
                    ),
                ),
                a.createElement(
                  "div",
                  {
                    className:
                      "text-[#c2ccaa] text-sm leading-relaxed mb-5 flex-grow line-clamp-3",
                  },
                  u ? a.createElement(Va, null, u) : "No description yet.",
                ),
                d.length > 0 &&
                  a.createElement(
                    "div",
                    { className: "flex flex-wrap gap-2 mb-5" },
                    d.map((e) =>
                      a.createElement(
                        "span",
                        {
                          key: e,
                          className:
                            "text-xs font-semibold px-2.5 py-1 rounded-full bg-[#8cfcfb]/15 text-[#8cfcfb]",
                        },
                        e,
                      ),
                    ),
                  ),
                a.createElement(
                  "div",
                  {
                    className:
                      "mt-auto pt-4 border-t border-[#c2ccaa]/10 flex flex-wrap items-center gap-3",
                  },
                  b &&
                    a.createElement(
                      "span",
                      { className: "text-xs text-[#c2ccaa]/60" },
                      "Added ",
                      b,
                    ),
                  a.createElement(
                    "div",
                    {
                      className:
                        "ml-auto flex items-center gap-1.5 opacity-100 sm:opacity-0 sm:group-hover:opacity-100 sm:group-focus-within:opacity-100 transition-opacity",
                    },
                    a.createElement(
                      "button",
                      {
                        type: "button",
                        onClick: (e) => {
                          (e.stopPropagation(), o(t));
                        },
                        disabled: i,
                        "aria-label": `Edit ${c}`,
                        className:
                          "p-2 rounded-lg text-[#c2ccaa] hover:text-white hover:bg-white/10 transition-colors disabled:opacity-40 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#8cfcfb]",
                      },
                      a.createElement(
                        "svg",
                        {
                          className: "w-4 h-4 fill-none stroke-current",
                          strokeWidth: "2",
                          viewBox: "0 0 24 24",
                          "aria-hidden": "true",
                        },
                        a.createElement("path", {
                          strokeLinecap: "round",
                          strokeLinejoin: "round",
                          d: "M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z",
                        }),
                      ),
                    ),
                    a.createElement(
                      "button",
                      {
                        type: "button",
                        onClick: (e) => {
                          (e.stopPropagation(), s(t));
                        },
                        disabled: i,
                        "aria-label": `Delete ${c}`,
                        className:
                          "p-2 rounded-lg text-red-400 hover:text-red-300 hover:bg-red-400/10 transition-colors disabled:opacity-40 focus:outline-none focus-visible:ring-2 focus-visible:ring-red-400",
                      },
                      i
                        ? a.createElement(Xa, { className: "w-4 h-4" })
                        : a.createElement(
                            "svg",
                            {
                              className: "w-4 h-4 fill-none stroke-current",
                              strokeWidth: "2",
                              viewBox: "0 0 24 24",
                              "aria-hidden": "true",
                            },
                            a.createElement("path", {
                              strokeLinecap: "round",
                              strokeLinejoin: "round",
                              d: "M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16",
                            }),
                          ),
                    ),
                  ),
                  m &&
                    a.createElement(
                      "a",
                      {
                        href: m,
                        target: "_blank",
                        rel: "noopener noreferrer",
                        onClick: (e) => e.stopPropagation(),
                        "aria-label": `Visit ${c} (opens in a new tab)`,
                        className:
                          "inline-flex items-center gap-2 py-2 px-4 rounded-lg bg-[#8cfcfb]/10 text-[#8cfcfb] font-semibold border border-[#8cfcfb]/30 hover:bg-[#8cfcfb] hover:text-black transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#8cfcfb]",
                      },
                      "Visit site",
                      a.createElement(
                        "svg",
                        {
                          viewBox: "0 0 20 20",
                          className: "w-4 h-4 fill-none stroke-current",
                          strokeWidth: "2",
                          "aria-hidden": "true",
                        },
                        a.createElement("path", {
                          d: "M11 3h6v6M17 3l-8 8M8 5H4a1 1 0 00-1 1v10a1 1 0 001 1h10a1 1 0 001-1v-4",
                          strokeLinecap: "round",
                          strokeLinejoin: "round",
                        }),
                      ),
                    ),
                ),
              ),
            );
          };
        let tn = 0;
        const rn = (e) => {
            let {
              onClose: t,
              labelledBy: r,
              initialFocusRef: n,
              dismissible: o = !0,
              className: s = "max-w-xl",
              children: i,
            } = e;
            const c = (0, a.useRef)(null),
              d = (0, a.useRef)(!1),
              m = (0, a.useRef)(t),
              u = (0, a.useRef)(o);
            return (
              (m.current = t),
              (u.current = o),
              (0, a.useEffect)(() => {
                const e = document.activeElement;
                ((tn += 1),
                  (document.body.style.overflow = "hidden"),
                  (n?.current || c.current)?.focus());
                const t = (e) => {
                  "Escape" === e.key && u.current && m.current();
                };
                return (
                  window.addEventListener("keydown", t),
                  () => {
                    (window.removeEventListener("keydown", t),
                      (tn -= 1),
                      0 === tn && (document.body.style.overflow = ""));
                    const r = document.activeElement;
                    (r && r !== document.body) || !e?.isConnected || e.focus();
                  }
                );
              }, []),
              a.createElement(
                l.P.div,
                {
                  className:
                    "fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-sm",
                  initial: { opacity: 0 },
                  animate: { opacity: 1 },
                  exit: { opacity: 0 },
                  transition: { duration: 0.2 },
                  onMouseDown: (e) => {
                    d.current = e.target === e.currentTarget;
                  },
                  onClick: (e) => {
                    d.current && e.target === e.currentTarget && o && t();
                  },
                },
                a.createElement(
                  l.P.div,
                  {
                    ref: c,
                    role: "dialog",
                    "aria-modal": "true",
                    "aria-labelledby": r,
                    tabIndex: -1,
                    initial: { opacity: 0, y: 24, scale: 0.97 },
                    animate: { opacity: 1, y: 0, scale: 1 },
                    exit: { opacity: 0, y: 16, scale: 0.97 },
                    transition: { duration: 0.25 },
                    className: `relative w-full ${s} max-h-[85vh] overflow-y-auto rounded-2xl bg-gradient-to-b from-[#7a0f0e] to-[#5a0a09] border border-[#8cfcfb]/30 shadow-[0_24px_60px_rgba(0,0,0,0.6)] focus:outline-none`,
                  },
                  i,
                ),
              )
            );
          },
          an = a.forwardRef((e, t) => {
            let { onClick: r, disabled: n } = e;
            return a.createElement(
              "button",
              {
                ref: t,
                type: "button",
                onClick: r,
                disabled: n,
                "aria-label": "Close",
                className:
                  "shrink-0 w-9 h-9 rounded-full text-2xl leading-none text-[#c2ccaa] hover:text-white hover:bg-white/10 disabled:opacity-40 disabled:pointer-events-none focus:outline-none focus-visible:ring-2 focus-visible:ring-[#8cfcfb]",
              },
              "×",
            );
          }),
          nn = (e) => {
            let { resource: t, onClose: r, onEdit: n, onDelete: l } = e;
            const o = (0, a.useRef)(null),
              {
                title: s,
                types: i,
                subCategories: c,
                url: d,
                description: m,
                rating: u,
                addedAt: f,
              } = t,
              p = $a(d),
              g = Ra(f);
            return a.createElement(
              rn,
              {
                onClose: r,
                labelledBy: "resource-modal-title",
                initialFocusRef: o,
              },
              a.createElement(
                "div",
                { className: "p-6 sm:p-8" },
                a.createElement(
                  "div",
                  { className: "flex items-start gap-4 mb-6" },
                  a.createElement(Ka, { url: d, title: s }),
                  a.createElement(
                    "div",
                    { className: "min-w-0 flex-1" },
                    a.createElement(
                      "h3",
                      {
                        id: "resource-modal-title",
                        className:
                          "text-2xl font-display font-semibold text-white leading-snug break-words",
                      },
                      s,
                    ),
                    p &&
                      a.createElement(
                        "p",
                        { className: "text-sm text-[#c2ccaa]/70 break-all" },
                        p,
                      ),
                  ),
                  a.createElement(
                    "button",
                    {
                      ref: o,
                      type: "button",
                      onClick: r,
                      "aria-label": "Close",
                      className:
                        "shrink-0 w-9 h-9 rounded-full text-2xl leading-none text-[#c2ccaa] hover:text-white hover:bg-white/10 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#8cfcfb]",
                    },
                    "×",
                  ),
                ),
                a.createElement(
                  "div",
                  {
                    className:
                      "text-[#c2ccaa] leading-relaxed mb-6 break-words",
                  },
                  m
                    ? a.createElement(Ja, null, m)
                    : a.createElement("p", null, "No description yet."),
                ),
                (i.length > 0 || c.length > 0) &&
                  a.createElement(
                    "div",
                    { className: "flex flex-wrap gap-2 mb-6" },
                    i.map((e) =>
                      a.createElement(
                        "span",
                        {
                          key: `type-${e}`,
                          className:
                            "text-xs font-semibold px-2.5 py-1 rounded-full bg-black/30 text-[#c2ccaa]",
                        },
                        e,
                      ),
                    ),
                    c.map((e) =>
                      a.createElement(
                        "span",
                        {
                          key: `sub-${e}`,
                          className:
                            "text-xs font-semibold px-2.5 py-1 rounded-full bg-[#8cfcfb]/15 text-[#8cfcfb]",
                        },
                        e,
                      ),
                    ),
                  ),
                a.createElement(
                  "dl",
                  { className: "grid grid-cols-2 gap-4 mb-6 text-sm" },
                  a.createElement(
                    "div",
                    { className: "rounded-lg bg-black/25 p-3" },
                    a.createElement(
                      "dt",
                      { className: "text-[#c2ccaa]/60 mb-1" },
                      "Rating",
                    ),
                    a.createElement(
                      "dd",
                      { className: "font-semibold text-[#8cfcfb]" },
                      u > 0 ? u : "Not rated",
                    ),
                  ),
                  a.createElement(
                    "div",
                    { className: "rounded-lg bg-black/25 p-3" },
                    a.createElement(
                      "dt",
                      { className: "text-[#c2ccaa]/60 mb-1" },
                      "Added",
                    ),
                    a.createElement(
                      "dd",
                      { className: "font-semibold text-white" },
                      g || "Unknown",
                    ),
                  ),
                ),
                d &&
                  a.createElement(
                    "a",
                    {
                      href: d,
                      target: "_blank",
                      rel: "noopener noreferrer",
                      "aria-label": `Visit ${s} (opens in a new tab)`,
                      className:
                        "w-full inline-flex items-center justify-center gap-2 py-3 px-4 rounded-lg bg-[#8cfcfb] text-black font-semibold hover:bg-white transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-white",
                    },
                    "Visit site",
                    a.createElement(
                      "svg",
                      {
                        viewBox: "0 0 20 20",
                        className: "w-4 h-4 fill-none stroke-current",
                        strokeWidth: "2",
                        "aria-hidden": "true",
                      },
                      a.createElement("path", {
                        d: "M11 3h6v6M17 3l-8 8M8 5H4a1 1 0 00-1 1v10a1 1 0 001 1h10a1 1 0 001-1v-4",
                        strokeLinecap: "round",
                        strokeLinejoin: "round",
                      }),
                    ),
                  ),
                a.createElement(
                  "div",
                  { className: "mt-3 grid grid-cols-2 gap-3" },
                  a.createElement(
                    "button",
                    {
                      type: "button",
                      onClick: () => n(t),
                      className:
                        "inline-flex items-center justify-center gap-2 py-2.5 px-4 rounded-lg bg-black/25 text-[#c2ccaa] font-semibold border border-[#c2ccaa]/20 hover:border-[#8cfcfb]/60 hover:text-[#8cfcfb] transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#8cfcfb]",
                    },
                    a.createElement(Lr.A, {
                      className: "w-4 h-4",
                      "aria-hidden": "true",
                    }),
                    "Edit",
                  ),
                  a.createElement(
                    "button",
                    {
                      type: "button",
                      onClick: () => l(t),
                      className:
                        "inline-flex items-center justify-center gap-2 py-2.5 px-4 rounded-lg bg-black/25 text-red-300 font-semibold border border-red-400/25 hover:bg-red-500 hover:border-red-500 hover:text-white transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-red-400",
                    },
                    a.createElement(Dr.A, {
                      className: "w-4 h-4",
                      "aria-hidden": "true",
                    }),
                    "Delete",
                  ),
                ),
              ),
            );
          },
          ln =
            "w-full bg-[#1a0a0a] border border-[#c2ccaa]/30 rounded-lg py-2.5 px-3.5 text-white placeholder:text-[#c2ccaa]/40 focus:outline-none focus:border-[#8cfcfb] focus:ring-1 focus:ring-[#8cfcfb] transition-colors aria-[invalid=true]:border-red-400",
          on = "block text-sm font-semibold text-white mb-1.5",
          sn = (e) => {
            let { id: t, children: r } = e;
            return r
              ? a.createElement(
                  "p",
                  { id: t, className: "mt-1.5 text-sm text-red-300" },
                  r,
                )
              : null;
          },
          cn = (e) => {
            let {
              resource: t,
              subOptions: r,
              takenUrls: n,
              onClose: l,
              onSubmit: o,
            } = e;
            const s = Boolean(t),
              [i, c] = (0, a.useState)(() =>
                ((e) => ({
                  title: e?.title ?? "",
                  url: e?.url ?? "",
                  subCategories: e?.subCategories ?? [],
                  description: e?.description ?? "",
                  rating: e?.rating > 0 ? String(e.rating) : "",
                }))(t),
              ),
              [d, m] = (0, a.useState)(""),
              [u, f] = (0, a.useState)("write"),
              [p, g] = (0, a.useState)({}),
              [b, h] = (0, a.useState)(""),
              [x, y] = (0, a.useState)(!1),
              E = (0, a.useRef)(null),
              v = (e) => (t) => {
                const { value: r } = t.target;
                (c((t) => ({ ...t, [e]: r })),
                  g((t) => ({ ...t, [e]: void 0 })));
              },
              N = (e) => {
                const t = za(e);
                (t.length &&
                  c((e) => ({
                    ...e,
                    subCategories: [...new Set([...e.subCategories, ...t])],
                  })),
                  m(""));
              },
              w = (e) =>
                c((t) => ({
                  ...t,
                  subCategories: t.subCategories.filter((t) => t !== e),
                })),
              k = r.filter((e) => "All" !== e && !i.subCategories.includes(e)),
              C = s ? "Edit resource" : "Add resource";
            return a.createElement(
              rn,
              {
                onClose: l,
                labelledBy: "resource-form-title",
                initialFocusRef: E,
                dismissible: !x,
                className: "max-w-2xl",
              },
              a.createElement(
                "form",
                {
                  onSubmit: async (e) => {
                    if ((e.preventDefault(), x)) return;
                    const r = {
                        ...i,
                        url: i.url.trim(),
                        subCategories: [
                          ...new Set([...i.subCategories, ...za(d)]),
                        ],
                      },
                      a = ((e) => {
                        const r = {};
                        if (
                          (e.url
                            ? ((e) => {
                                try {
                                  const { protocol: t } = new URL(e);
                                  return "http:" === t || "https:" === t;
                                } catch {
                                  return !1;
                                }
                              })(e.url)
                              ? e.url !== t?.url &&
                                n.has(e.url) &&
                                (r.url =
                                  "A resource with this URL already exists.")
                              : (r.url =
                                  "Enter a full URL starting with http:// or https://.")
                            : (r.url = "URL is required."),
                          "" !== e.rating)
                        ) {
                          const t = Number(e.rating);
                          (!Number.isFinite(t) || t < 0 || t > 5) &&
                            (r.rating = "Rating must be between 0 and 5.");
                        }
                        return r;
                      })(r);
                    if ((g(a), !Object.keys(a).length)) {
                      (y(!0), h(""));
                      try {
                        await o(r);
                      } catch (e) {
                        (h(e.message), y(!1));
                      }
                    }
                  },
                  noValidate: !0,
                  className: "p-6 sm:p-8",
                },
                a.createElement(
                  "div",
                  { className: "flex items-start gap-4 mb-6" },
                  a.createElement(
                    "h3",
                    {
                      id: "resource-form-title",
                      className:
                        "flex-1 text-2xl font-display font-semibold text-white",
                    },
                    C,
                  ),
                  a.createElement(an, { onClick: l, disabled: x }),
                ),
                a.createElement(
                  "fieldset",
                  { disabled: x, className: "space-y-5" },
                  a.createElement(
                    "div",
                    null,
                    a.createElement(
                      "label",
                      { htmlFor: "rf-title", className: on },
                      "Title",
                    ),
                    a.createElement("input", {
                      ref: E,
                      id: "rf-title",
                      type: "text",
                      value: i.title,
                      onChange: v("title"),
                      placeholder: "e.g. UI Verse",
                      className: ln,
                    }),
                  ),
                  a.createElement(
                    "div",
                    null,
                    a.createElement(
                      "label",
                      { htmlFor: "rf-url", className: on },
                      "URL ",
                      a.createElement(
                        "span",
                        { className: "text-[#8cfcfb]" },
                        "*",
                      ),
                    ),
                    a.createElement("input", {
                      id: "rf-url",
                      type: "url",
                      inputMode: "url",
                      required: !0,
                      value: i.url,
                      onChange: v("url"),
                      placeholder: "https://example.com",
                      "aria-invalid": Boolean(p.url),
                      "aria-describedby": p.url ? "rf-url-error" : void 0,
                      className: ln,
                    }),
                    a.createElement(sn, { id: "rf-url-error" }, p.url),
                  ),
                  a.createElement(
                    "div",
                    null,
                    a.createElement(
                      "label",
                      { htmlFor: "rf-sub", className: on },
                      "Categories",
                    ),
                    i.subCategories.length > 0 &&
                      a.createElement(
                        "ul",
                        {
                          className: "flex flex-wrap gap-2 mb-2",
                          "aria-label": "Selected categories",
                        },
                        i.subCategories.map((e) =>
                          a.createElement(
                            "li",
                            { key: e },
                            a.createElement(
                              "button",
                              {
                                type: "button",
                                onClick: () => w(e),
                                "aria-label": `Remove ${e}`,
                                className:
                                  "inline-flex items-center gap-1.5 text-xs font-semibold pl-2.5 pr-2 py-1 rounded-full bg-[#8cfcfb]/15 text-[#8cfcfb] hover:bg-[#8cfcfb]/25 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#8cfcfb]",
                              },
                              e,
                              a.createElement(
                                "span",
                                { "aria-hidden": "true" },
                                "×",
                              ),
                            ),
                          ),
                        ),
                      ),
                    a.createElement("input", {
                      id: "rf-sub",
                      type: "text",
                      value: d,
                      onChange: (e) => {
                        const { value: t } = e.target;
                        t.includes(",") ? N(t) : m(t);
                      },
                      onKeyDown: (e) => {
                        "Enter" === e.key
                          ? (e.preventDefault(), N(d))
                          : "Backspace" === e.key &&
                            !d &&
                            i.subCategories.length &&
                            w(i.subCategories[i.subCategories.length - 1]);
                      },
                      onBlur: () => N(d),
                      placeholder: "Type a category and press Enter",
                      "aria-describedby": "rf-sub-hint",
                      className: ln,
                    }),
                    a.createElement(
                      "p",
                      {
                        id: "rf-sub-hint",
                        className: "mt-1.5 text-xs text-[#c2ccaa]/60",
                      },
                      "Separate several with commas.",
                    ),
                    k.length > 0 &&
                      a.createElement(
                        "div",
                        { className: "mt-2 flex flex-wrap gap-2" },
                        k.map((e) =>
                          a.createElement(
                            "button",
                            {
                              key: e,
                              type: "button",
                              onClick: () => N(e),
                              className:
                                "text-xs px-2.5 py-1 rounded-full border border-[#c2ccaa]/25 text-[#c2ccaa] hover:border-[#8cfcfb]/60 hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-[#8cfcfb]",
                            },
                            "+ ",
                            e,
                          ),
                        ),
                      ),
                  ),
                  a.createElement(
                    "div",
                    null,
                    a.createElement(
                      "div",
                      { className: "flex items-center justify-between mb-1.5" },
                      a.createElement(
                        "label",
                        {
                          htmlFor: "rf-desc",
                          className: "text-sm font-semibold text-white",
                        },
                        "Description",
                      ),
                      a.createElement(
                        "div",
                        {
                          role: "tablist",
                          "aria-label": "Description mode",
                          className:
                            "inline-flex rounded-lg bg-black/30 p-0.5 text-xs",
                        },
                        ["write", "preview"].map((e) =>
                          a.createElement(
                            "button",
                            {
                              key: e,
                              type: "button",
                              role: "tab",
                              "aria-selected": u === e,
                              onClick: () => f(e),
                              className:
                                "px-3 py-1 rounded-md capitalize font-semibold transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#8cfcfb] " +
                                (u === e
                                  ? "bg-[#8cfcfb] text-black"
                                  : "text-[#c2ccaa] hover:text-white"),
                            },
                            e,
                          ),
                        ),
                      ),
                    ),
                    "write" === u
                      ? a.createElement("textarea", {
                          id: "rf-desc",
                          rows: 7,
                          value: i.description,
                          onChange: v("description"),
                          placeholder:
                            "What is it, and why is it useful? Markdown is supported.",
                          className: `${ln} font-mono text-sm leading-relaxed resize-y min-h-[9rem]`,
                        })
                      : a.createElement(
                          "div",
                          {
                            className:
                              "min-h-[9rem] max-h-80 overflow-y-auto rounded-lg border border-[#c2ccaa]/30 bg-[#1a0a0a] p-4 text-[#c2ccaa] leading-relaxed break-words",
                          },
                          i.description.trim()
                            ? a.createElement(Ja, null, i.description)
                            : a.createElement(
                                "p",
                                { className: "text-[#c2ccaa]/50" },
                                "Nothing to preview yet.",
                              ),
                        ),
                    a.createElement(
                      "p",
                      { className: "mt-1.5 text-xs text-[#c2ccaa]/60" },
                      "Supports Markdown: **bold**, _italic_, `code`, lists, links and tables.",
                    ),
                  ),
                  a.createElement(
                    "div",
                    { className: "max-w-[10rem]" },
                    a.createElement(
                      "label",
                      { htmlFor: "rf-rating", className: on },
                      "Rating (0–5)",
                    ),
                    a.createElement("input", {
                      id: "rf-rating",
                      type: "number",
                      min: 0,
                      max: 5,
                      step: 1,
                      value: i.rating,
                      onChange: v("rating"),
                      placeholder: "—",
                      "aria-invalid": Boolean(p.rating),
                      "aria-describedby": p.rating ? "rf-rating-error" : void 0,
                      className: ln,
                    }),
                    a.createElement(sn, { id: "rf-rating-error" }, p.rating),
                  ),
                ),
                b &&
                  a.createElement(
                    "p",
                    {
                      role: "alert",
                      className:
                        "mt-6 rounded-lg border border-red-400/40 bg-red-500/10 px-4 py-3 text-sm text-red-200",
                    },
                    b,
                  ),
                a.createElement(
                  "div",
                  {
                    className:
                      "mt-8 flex flex-col-reverse sm:flex-row sm:justify-end gap-3",
                  },
                  a.createElement(
                    "button",
                    {
                      type: "button",
                      onClick: l,
                      disabled: x,
                      className:
                        "py-2.5 px-5 rounded-lg text-[#c2ccaa] font-semibold border border-[#c2ccaa]/25 hover:text-white hover:border-[#c2ccaa]/60 disabled:opacity-40 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#8cfcfb]",
                    },
                    "Cancel",
                  ),
                  a.createElement(
                    "button",
                    {
                      type: "submit",
                      disabled: x,
                      className:
                        "py-2.5 px-5 rounded-lg bg-[#8cfcfb] text-black font-semibold hover:bg-white disabled:opacity-60 disabled:cursor-wait transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-white",
                    },
                    x ? "Saving…" : s ? "Save changes" : "Add resource",
                  ),
                ),
              ),
            );
          },
          dn = (e) => {
            let { resource: t, onClose: r, onConfirm: n } = e;
            const [l, o] = (0, a.useState)(!1),
              [s, i] = (0, a.useState)(""),
              c = (0, a.useRef)(null);
            return a.createElement(
              rn,
              {
                onClose: r,
                labelledBy: "resource-delete-title",
                initialFocusRef: c,
                dismissible: !l,
                className: "max-w-md",
              },
              a.createElement(
                "div",
                { className: "p-6 sm:p-8" },
                a.createElement(
                  "div",
                  {
                    className:
                      "w-12 h-12 mb-4 rounded-full bg-red-500/15 text-red-300 flex items-center justify-center",
                  },
                  a.createElement(Dr.A, {
                    className: "w-6 h-6",
                    "aria-hidden": "true",
                  }),
                ),
                a.createElement(
                  "h3",
                  {
                    id: "resource-delete-title",
                    className:
                      "text-xl font-display font-semibold text-white mb-2 break-words",
                  },
                  "Delete “",
                  t.title,
                  "”?",
                ),
                a.createElement(
                  "p",
                  { className: "text-[#c2ccaa]" },
                  "This removes the row from the Google Sheet. It can't be undone.",
                ),
                s &&
                  a.createElement(
                    "p",
                    {
                      role: "alert",
                      className:
                        "mt-4 rounded-lg border border-red-400/40 bg-red-500/10 px-4 py-3 text-sm text-red-200",
                    },
                    s,
                  ),
                a.createElement(
                  "div",
                  {
                    className:
                      "mt-8 flex flex-col-reverse sm:flex-row sm:justify-end gap-3",
                  },
                  a.createElement(
                    "button",
                    {
                      ref: c,
                      type: "button",
                      onClick: r,
                      disabled: l,
                      className:
                        "py-2.5 px-5 rounded-lg text-[#c2ccaa] font-semibold border border-[#c2ccaa]/25 hover:text-white hover:border-[#c2ccaa]/60 disabled:opacity-40 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#8cfcfb]",
                    },
                    "Cancel",
                  ),
                  a.createElement(
                    "button",
                    {
                      type: "button",
                      onClick: async () => {
                        (o(!0), i(""));
                        try {
                          await n(t);
                        } catch (e) {
                          (i(e.message), o(!1));
                        }
                      },
                      disabled: l,
                      className:
                        "py-2.5 px-5 rounded-lg bg-red-500 text-white font-semibold hover:bg-red-600 disabled:opacity-60 disabled:cursor-wait transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-red-300",
                    },
                    l ? "Deleting…" : "Delete",
                  ),
                ),
              ),
            );
          },
          mn = (e) => {
            let { toast: t, onDismiss: r } = e;
            return a.createElement(
              "div",
              {
                className:
                  "fixed bottom-20 left-1/2 -translate-x-1/2 z-[60] w-[calc(100%-2rem)] max-w-sm pointer-events-none",
                role: "status",
                "aria-live": "polite",
              },
              a.createElement(
                Ta.N,
                null,
                t &&
                  a.createElement(
                    l.P.div,
                    {
                      key: t.id,
                      initial: { opacity: 0, y: 16 },
                      animate: { opacity: 1, y: 0 },
                      exit: { opacity: 0, y: 16 },
                      className:
                        "pointer-events-auto flex items-start gap-3 rounded-xl border px-4 py-3 shadow-[0_12px_30px_rgba(0,0,0,0.5)] " +
                        ("error" === t.type
                          ? "bg-[#3a0a0a] border-red-400/40 text-red-200"
                          : "bg-[#0d1f1f] border-[#8cfcfb]/40 text-[#8cfcfb]"),
                    },
                    a.createElement(
                      "p",
                      { className: "flex-1 text-sm font-semibold" },
                      t.message,
                    ),
                    a.createElement(
                      "button",
                      {
                        type: "button",
                        onClick: r,
                        "aria-label": "Dismiss",
                        className:
                          "-mr-1 w-6 h-6 rounded-full leading-none opacity-70 hover:opacity-100 focus:outline-none focus-visible:ring-2 focus-visible:ring-current",
                      },
                      "×",
                    ),
                  ),
              ),
            );
          },
          un = () => {
            const [e, t] = (0, a.useState)([]),
              [r, n] = (0, a.useState)(!0),
              [o, s] = (0, a.useState)(null),
              [i, c] = (0, a.useState)(""),
              [d, m] = (0, a.useState)("All"),
              [u, f] = (0, a.useState)("newest"),
              [p, g] = (0, a.useState)(null),
              h = (0, a.useCallback)(() => g(null), []),
              [x, y] = (0, a.useState)(null),
              [E, v] = (0, a.useState)(null),
              [N, w] = (0, a.useState)(null),
              [k, C] = (0, a.useState)(() => new Set()),
              [S, A] = (0, a.useState)(null),
              M = (0, a.useCallback)(
                (e, t) => A({ type: e, message: t, id: Date.now() }),
                [],
              );
            (0, a.useEffect)(() => {
              if (!S) return;
              const e = setTimeout(() => A(null), 4500);
              return () => clearTimeout(e);
            }, [S]);
            const T = (0, a.useRef)(0),
              L = (0, a.useCallback)(
                async function () {
                  let { signal: e, silent: r = !1 } =
                    arguments.length > 0 && void 0 !== arguments[0]
                      ? arguments[0]
                      : {};
                  const a = ++T.current;
                  r || (n(!0), s(null));
                  try {
                    const r = await (async function () {
                      let { signal: e } =
                        arguments.length > 0 && void 0 !== arguments[0]
                          ? arguments[0]
                          : {};
                      const t = await fetch(ja, { signal: e }),
                        r = await Pa(
                          t,
                          "Couldn't load resources. Please try again.",
                        );
                      if (!Array.isArray(r))
                        throw new Error("Unexpected response from the server.");
                      return r;
                    })({ signal: e });
                    if (a !== T.current) return;
                    (C(
                      new Set(
                        r
                          .map((e) => String(e.resource_url ?? "").trim())
                          .filter(Boolean),
                      ),
                    ),
                      t(r.map(Fa).filter(Ua)),
                      s(null));
                  } catch (e) {
                    if ("AbortError" === e.name || a !== T.current) return;
                    r
                      ? M("error", `Couldn't refresh the list. ${e.message}`)
                      : s(e.message);
                  } finally {
                    r || a !== T.current || e?.aborted || n(!1);
                  }
                },
                [M],
              );
            (0, a.useEffect)(() => {
              const e = new AbortController();
              return (L({ signal: e.signal }), () => e.abort());
            }, [L]);
            const D = (0, a.useCallback)((e) => {
                (g(null), y({ resource: e }));
              }, []),
              O = (0, a.useCallback)((e) => {
                (g(null), v(e));
              }, []),
              j = (0, a.useMemo)(
                () => ["All", ...new Set(e.flatMap((e) => e.subCategories))],
                [e],
              ),
              P = (0, a.useMemo)(() => {
                const t = i.trim().toLowerCase();
                return e
                  .filter(
                    (e) =>
                      !("All" !== d && !e.subCategories.includes(d)) &&
                      (!t ||
                        [e.title, e.description, $a(e.url), ...e.subCategories]
                          .join(" ")
                          .toLowerCase()
                          .includes(t)),
                  )
                  .sort(Wa[u].fn);
              }, [e, i, d, u]),
              H = i || "All" !== d,
              _ = () => {
                (c(""), m("All"));
              };
            return a.createElement(
              La.x,
              { reducedMotion: "user" },
              a.createElement(
                "section",
                {
                  id: "dev-resources",
                  className: "py-20 relative overflow-hidden bg-[#000000]",
                },
                a.createElement("div", {
                  className:
                    "pointer-events-none absolute inset-x-0 top-0 h-96 bg-[radial-gradient(ellipse_at_top,rgba(140,252,251,0.08),transparent_65%)]",
                  "aria-hidden": "true",
                }),
                a.createElement(
                  "div",
                  {
                    className:
                      "container mx-auto px-6 min-h-[70vh] relative z-10",
                  },
                  a.createElement(
                    l.P.div,
                    {
                      className: "text-center mb-10",
                      initial: { opacity: 0, y: -24 },
                      animate: { opacity: 1, y: 0 },
                      transition: { duration: 0.6 },
                    },
                    a.createElement(
                      "h2",
                      {
                        className:
                          "text-4xl font-display font-semibold mb-4 text-white",
                      },
                      "Developer Resources",
                    ),
                    a.createElement(
                      "p",
                      { className: "text-[#c2ccaa] max-w-2xl mx-auto" },
                      "Hand-picked tools, libraries, and references. Search by name, or filter by category.",
                    ),
                    a.createElement(
                      "button",
                      {
                        type: "button",
                        onClick: () => y({ resource: null }),
                        "aria-haspopup": "dialog",
                        className:
                          "mt-6 inline-flex items-center gap-2 py-2.5 px-5 rounded-full bg-[#8cfcfb] text-black font-semibold hover:bg-white transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-black",
                      },
                      a.createElement(b.A, {
                        className: "w-4 h-4",
                        "aria-hidden": "true",
                      }),
                      "Add resource",
                    ),
                  ),
                  a.createElement(
                    "div",
                    {
                      className:
                        "flex flex-col sm:flex-row gap-3 max-w-2xl mx-auto mb-6",
                    },
                    a.createElement(
                      "div",
                      { className: "relative flex-1" },
                      a.createElement(
                        "svg",
                        {
                          viewBox: "0 0 20 20",
                          className:
                            "absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 fill-none stroke-[#c2ccaa]/60",
                          strokeWidth: "2",
                          "aria-hidden": "true",
                        },
                        a.createElement("circle", { cx: "9", cy: "9", r: "6" }),
                        a.createElement("path", {
                          d: "M14 14l4 4",
                          strokeLinecap: "round",
                        }),
                      ),
                      a.createElement("input", {
                        type: "text",
                        "aria-label": "Search resources",
                        placeholder: "Search by name, category, or description",
                        value: i,
                        onChange: (e) => c(e.target.value),
                        className:
                          "w-full bg-[#1a0a0a] border border-[#c2ccaa]/30 rounded-full py-3 pl-12 pr-11 text-white placeholder:text-[#c2ccaa]/50 focus:outline-none focus:border-[#8cfcfb] focus:ring-1 focus:ring-[#8cfcfb] transition-all",
                      }),
                      i &&
                        a.createElement(
                          "button",
                          {
                            type: "button",
                            onClick: () => c(""),
                            "aria-label": "Clear search",
                            className:
                              "absolute right-3 top-1/2 -translate-y-1/2 w-7 h-7 rounded-full text-[#c2ccaa] hover:text-white hover:bg-white/10 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#8cfcfb]",
                          },
                          "×",
                        ),
                    ),
                    a.createElement(
                      "select",
                      {
                        "aria-label": "Sort resources",
                        value: u,
                        onChange: (e) => f(e.target.value),
                        className:
                          "bg-[#1a0a0a] border border-[#c2ccaa]/30 rounded-full py-3 px-5 text-white focus:outline-none focus:border-[#8cfcfb] focus:ring-1 focus:ring-[#8cfcfb]",
                      },
                      Object.entries(Wa).map((e) => {
                        let [t, { label: r }] = e;
                        return a.createElement(
                          "option",
                          { key: t, value: t },
                          r,
                        );
                      }),
                    ),
                  ),
                  !r &&
                    !o &&
                    e.length > 0 &&
                    a.createElement(
                      "div",
                      { className: "max-w-4xl mx-auto mb-8 space-y-3" },
                      j.length > 2 &&
                        a.createElement(
                          "div",
                          {
                            className: "flex flex-wrap justify-center gap-2",
                            role: "group",
                            "aria-label": "Filter by sub-category",
                          },
                          j.map((e) =>
                            a.createElement(
                              Ya,
                              { key: e, active: d === e, onClick: () => m(e) },
                              e,
                            ),
                          ),
                        ),
                      a.createElement(
                        "p",
                        {
                          className: "text-center text-sm text-[#c2ccaa]/70",
                          "aria-live": "polite",
                        },
                        "Showing ",
                        P.length,
                        " of ",
                        e.length,
                        " ",
                        "resources",
                        H &&
                          a.createElement(
                            a.Fragment,
                            null,
                            " ",
                            a.createElement(
                              "button",
                              {
                                type: "button",
                                onClick: _,
                                className:
                                  "underline underline-offset-2 text-[#8cfcfb] hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-[#8cfcfb] rounded",
                              },
                              "Clear filters",
                            ),
                          ),
                      ),
                    ),
                  r
                    ? a.createElement(
                        "div",
                        {
                          className:
                            "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6",
                          "aria-busy": "true",
                        },
                        Array.from({ length: 6 }).map((e, t) =>
                          a.createElement(Qa, { key: t }),
                        ),
                      )
                    : o
                      ? a.createElement(
                          "div",
                          { className: "py-12 text-center", role: "alert" },
                          a.createElement(
                            "p",
                            { className: "text-xl text-red-400 mb-2" },
                            o,
                          ),
                          a.createElement(
                            "button",
                            {
                              type: "button",
                              onClick: () => L(),
                              className:
                                "text-[#8cfcfb] underline underline-offset-2 hover:text-white",
                            },
                            "Try again",
                          ),
                        )
                      : P.length > 0
                        ? a.createElement(
                            "div",
                            {
                              className:
                                "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6",
                            },
                            a.createElement(
                              Ta.N,
                              { mode: "popLayout" },
                              P.map((e, t) =>
                                a.createElement(en, {
                                  key: e.id,
                                  resource: e,
                                  index: t,
                                  onOpen: g,
                                  onEdit: D,
                                  onDelete: O,
                                  isDeleting: N === e.id,
                                }),
                              ),
                            ),
                          )
                        : a.createElement(
                            "div",
                            { className: "py-12 text-center" },
                            a.createElement(
                              "p",
                              { className: "text-xl text-[#c2ccaa] mb-3" },
                              0 === e.length
                                ? "No resources have been added yet."
                                : i
                                  ? `No resources match "${i}".`
                                  : "No resources in this category yet.",
                            ),
                            H &&
                              a.createElement(
                                "button",
                                {
                                  type: "button",
                                  onClick: _,
                                  className:
                                    "text-[#8cfcfb] underline underline-offset-2 hover:text-white",
                                },
                                "Clear filters",
                              ),
                          ),
                ),
                a.createElement(
                  Ta.N,
                  null,
                  p &&
                    a.createElement(nn, {
                      key: p.id,
                      resource: p,
                      onClose: h,
                      onEdit: D,
                      onDelete: O,
                    }),
                ),
                a.createElement(
                  Ta.N,
                  null,
                  x &&
                    a.createElement(cn, {
                      key: x.resource ? `edit-${x.resource.id}` : "add",
                      resource: x.resource,
                      subOptions: j,
                      takenUrls: k,
                      onClose: () => y(null),
                      onSubmit: async (e) => {
                        const r = x?.resource;
                        if (r) {
                          const a = r.types.length ? r.types : [Ba],
                            n = Ga(e, a);
                          (e.url !== r.url && (n.new_resource_url = e.url),
                            await ((e, t) =>
                              Ha(
                                { ...t, action: "update", resource_url: e },
                                "Couldn't save your changes. Please try again.",
                              ))(r.url, n));
                          const l = Fa({
                            ...n,
                            resource_url: e.url,
                            resource_timestamp: r.addedAt
                              ? new Date(r.addedAt).toISOString()
                              : "",
                          });
                          (t((e) => e.map((e) => (e.id === r.id ? l : e))),
                            M("success", "Resource updated."));
                        } else {
                          const r = {
                            ...Ga(e, [Ba]),
                            resource_url: e.url,
                            resource_timestamp: new Date().toISOString(),
                          };
                          (await ((e) =>
                            Ha(
                              e,
                              "Couldn't add the resource. Please try again.",
                            ))(r),
                            t((e) => [Fa(r), ...e]),
                            M("success", "Resource added."));
                        }
                        (C((t) => {
                          const a = new Set(t);
                          return (r && a.delete(r.url), a.add(e.url), a);
                        }),
                          y(null),
                          L({ silent: !0 }));
                      },
                    }),
                ),
                a.createElement(
                  Ta.N,
                  null,
                  E &&
                    a.createElement(dn, {
                      key: `delete-${E.id}`,
                      resource: E,
                      onClose: () => v(null),
                      onConfirm: async (e) => {
                        w(e.id);
                        try {
                          await ((r = e.url),
                          Ha(
                            { action: "delete", resource_url: r },
                            "Couldn't delete the resource. Please try again.",
                          ));
                        } finally {
                          w(null);
                        }
                        var r;
                        (t((t) => t.filter((t) => t.id !== e.id)),
                          C((t) => {
                            const r = new Set(t);
                            return (r.delete(e.url), r);
                          }),
                          v(null),
                          M("success", `Deleted “${e.title}”.`),
                          L({ silent: !0 }));
                      },
                    }),
                ),
                a.createElement(mn, { toast: S, onDismiss: () => A(null) }),
              ),
            );
          };
        function fn(e) {
          let {
            checked: t,
            onChange: r,
            disabled: n,
            labelledBy: l,
            describedBy: o,
            label: s,
            className: i,
          } = e;
          return a.createElement(
            "button",
            {
              type: "button",
              role: "switch",
              "aria-checked": t,
              "aria-label": s,
              "aria-labelledby": l,
              "aria-describedby": o,
              disabled: n,
              onClick: () => r(!t),
              className: E(
                "relative inline-flex h-6 w-11 shrink-0 items-center rounded-full transition-colors",
                "outline-none focus-visible:ring-[3px] focus-visible:ring-brand-fg/40",
                "disabled:cursor-not-allowed",
                t ? "bg-brand-fg" : "bg-muted-foreground/50",
                i,
              ),
            },
            a.createElement("span", {
              className: E(
                "inline-block h-5 w-5 rounded-full bg-white shadow transition-transform",
                t ? "translate-x-[22px]" : "translate-x-0.5",
              ),
            }),
          );
        }
        const pn = "rounded-xl border border-border bg-card",
          gn = [
            { value: "all", label: "All" },
            { value: "unread", label: "Unread" },
            { value: "success", label: "Success" },
            { value: "info", label: "Info" },
            { value: "warning", label: "Warnings" },
            { value: "error", label: "Errors" },
          ],
          bn = function () {
            const {
                notifications: e,
                unreadCount: t,
                markAllRead: r,
                clearAll: n,
                restore: l,
                prefs: o,
                setPrefs: s,
              } = qt(),
              [i, c] = (0, a.useState)("all"),
              d = e.filter(
                (e) => "all" === i || ("unread" === i ? !e.read : e.type === i),
              );
            return a.createElement(
              "div",
              { className: "container mx-auto px-4 py-6 md:px-6" },
              a.createElement(
                "header",
                { className: "mb-6" },
                a.createElement(
                  "h1",
                  {
                    className:
                      "font-display text-2xl font-semibold text-foreground md:text-3xl",
                  },
                  "Notifications",
                ),
                a.createElement(
                  "p",
                  { className: "text-sm text-muted-foreground" },
                  "Task sync results and other updates",
                ),
              ),
              a.createElement(
                "div",
                { className: "grid gap-6 xl:grid-cols-3" },
                a.createElement(
                  "section",
                  { className: E(pn, "overflow-hidden xl:col-span-2") },
                  a.createElement(
                    "div",
                    { className: "px-6 pb-4 pt-5" },
                    a.createElement(
                      "h2",
                      {
                        className:
                          "flex items-center gap-2 text-base font-semibold",
                      },
                      a.createElement(dt.A, {
                        className: "h-4 w-4 text-brand-fg",
                      }),
                      "Inbox",
                      t > 0 &&
                        a.createElement(
                          "span",
                          {
                            className:
                              "rounded-full bg-brand-soft px-2 py-0.5 text-xs font-medium text-brand-fg",
                          },
                          t,
                          " unread",
                        ),
                    ),
                    a.createElement(
                      "p",
                      { className: "mt-1 text-sm text-muted-foreground" },
                      "Kept in this browser for your account. The newest 50 are saved.",
                    ),
                  ),
                  a.createElement(
                    "div",
                    {
                      className:
                        "flex flex-wrap items-center justify-between gap-3 border-y border-border px-6 py-3",
                    },
                    a.createElement(
                      "div",
                      {
                        role: "group",
                        "aria-label": "Filter notifications",
                        className: "flex flex-wrap gap-1",
                      },
                      gn.map((e) =>
                        a.createElement(
                          "button",
                          {
                            key: e.value,
                            type: "button",
                            "aria-pressed": i === e.value,
                            onClick: () => c(e.value),
                            className: E(
                              "rounded-md px-2.5 py-1 text-xs font-medium outline-none transition-colors focus-visible:ring-[3px] focus-visible:ring-brand-fg/40",
                              i === e.value
                                ? "bg-brand-soft text-brand-fg ring-1 ring-brand-fg/25"
                                : "text-muted-foreground hover:bg-white/10 hover:text-foreground",
                            ),
                          },
                          e.label,
                        ),
                      ),
                    ),
                    a.createElement(
                      "div",
                      { className: "flex gap-2" },
                      a.createElement(
                        k,
                        {
                          variant: "outline",
                          size: "sm",
                          onClick: r,
                          disabled: 0 === t,
                        },
                        a.createElement(At.A, { className: "h-4 w-4" }),
                        "Mark all read",
                      ),
                      a.createElement(
                        k,
                        {
                          variant: "outline",
                          size: "sm",
                          onClick: function () {
                            const t = e;
                            (n(),
                              Te.info("Notifications cleared", {
                                action: { label: "Undo", onClick: () => l(t) },
                              }));
                          },
                          disabled: 0 === e.length,
                        },
                        a.createElement(Dr.A, { className: "h-4 w-4" }),
                        "Clear all",
                      ),
                    ),
                  ),
                  a.createElement(Zt, {
                    items: d,
                    emptyTitle:
                      0 === e.length
                        ? "You're all caught up"
                        : "Nothing matches this filter",
                    emptyDescription:
                      0 === e.length
                        ? "New notifications will show up here."
                        : "Try a different filter.",
                  }),
                ),
                a.createElement(
                  "section",
                  { className: E(pn, "self-start p-6") },
                  a.createElement(
                    "h2",
                    { className: "text-base font-semibold" },
                    "Preferences",
                  ),
                  a.createElement(
                    "p",
                    { className: "mt-1 text-sm text-muted-foreground" },
                    "Choose how notifications reach you",
                  ),
                  a.createElement(
                    "div",
                    {
                      className:
                        "mt-4 flex items-center justify-between gap-4 rounded-lg border border-border p-4",
                    },
                    a.createElement(
                      "div",
                      null,
                      a.createElement(
                        "div",
                        {
                          id: "popups-label",
                          className: "text-sm font-medium",
                        },
                        "Pop-up notifications",
                      ),
                      a.createElement(
                        "p",
                        {
                          id: "popups-desc",
                          className: "text-xs text-muted-foreground",
                        },
                        "When off, only errors pop up. Your inbox still fills up as usual.",
                      ),
                    ),
                    a.createElement(fn, {
                      checked: o.popups,
                      onChange: (e) => s({ popups: e }),
                      labelledBy: "popups-label",
                      describedBy: "popups-desc",
                    }),
                  ),
                ),
              ),
            );
          },
          hn = function () {
            return a.createElement(
              "div",
              {
                className:
                  "flex flex-col items-center justify-center min-h-screen bg-[#000000] text-[#c2ccaa]",
              },
              a.createElement("h1", null, "Notes"),
              a.createElement(
                "a",
                {
                  href: "https://docs.google.com/document/d/1YI_R4m_rr6TnaQ9K3qSY26MExzZiM2dJlJwaXSVM438/edit?usp=sharing",
                  target: "_blank",
                  rel: "noopener noreferrer",
                  className:
                    "inline-block mt-4 px-4 py-2 rounded-md bg-blue-600 text-white font-medium hover:bg-blue-700 transition-colors",
                },
                "Open Nec Doc",
              ),
            );
          },
          xn = function () {
            const { isAuthenticated: e } = Ge(),
              t = (0, s.zy)();
            return e
              ? a.createElement(s.sv, null)
              : a.createElement(s.C5, {
                  to: "/login",
                  replace: !0,
                  state: { from: t },
                });
          },
          yn = function () {
            const { isAdmin: e } = Ge();
            return e
              ? a.createElement(s.sv, null)
              : a.createElement(
                  "div",
                  {
                    className:
                      "flex min-h-[60vh] items-center justify-center px-4",
                  },
                  a.createElement(
                    "div",
                    {
                      className:
                        "w-full max-w-md rounded-xl border border-border bg-card p-6 text-center",
                    },
                    a.createElement(
                      "span",
                      {
                        className:
                          "mx-auto flex h-11 w-11 items-center justify-center rounded-full bg-secondary",
                      },
                      a.createElement(Nr.A, {
                        className: "h-5 w-5 text-muted-foreground",
                      }),
                    ),
                    a.createElement(
                      "h1",
                      {
                        className:
                          "mt-4 font-display text-xl font-semibold text-foreground",
                      },
                      "Admin access only",
                    ),
                    a.createElement(
                      "p",
                      { className: "mt-2 text-sm text-muted-foreground" },
                      "This page isn't available with a demo account.",
                    ),
                    a.createElement(
                      s.N_,
                      {
                        to: "/",
                        className:
                          "mt-5 inline-block text-sm font-medium text-accent underline-offset-4 hover:underline",
                      },
                      "Back to home",
                    ),
                  ),
                );
          },
          En = () => {
            const e = (0, s.zy)(),
              t = "/login" === e.pathname || "/signup" === e.pathname;
            return a.createElement(
              "div",
              {
                className:
                  "flex min-h-screen min-w-0 flex-col bg-[#000000] text-[#c2ccaa]",
              },
              !t && a.createElement(sr, null),
              a.createElement(
                "main",
                { className: "min-w-0 flex-1" },
                a.createElement(
                  s.BV,
                  null,
                  a.createElement(s.qh, {
                    path: "/login",
                    element: a.createElement(Cr, null),
                  }),
                  a.createElement(s.qh, {
                    path: "/signup",
                    element: a.createElement(Tr, null),
                  }),
                  a.createElement(
                    s.qh,
                    { element: a.createElement(xn, null) },
                    a.createElement(s.qh, {
                      path: "/",
                      element: a.createElement(ct, null),
                    }),
                    a.createElement(s.qh, {
                      path: "/time-planner",
                      element: a.createElement(Ma, null),
                    }),
                    a.createElement(s.qh, {
                      path: "/project-track",
                      element: a.createElement(Pr, null),
                    }),
                    a.createElement(s.qh, {
                      path: "/todo-list",
                      element: a.createElement(na, null),
                    }),
                    a.createElement(
                      s.qh,
                      { element: a.createElement(yn, null) },
                      a.createElement(s.qh, {
                        path: "/nec-doc",
                        element: a.createElement(hn, null),
                      }),
                      a.createElement(s.qh, {
                        path: "/dev-res-admin",
                        element: a.createElement(un, null),
                      }),
                    ),
                    a.createElement(s.qh, {
                      path: "/notifications",
                      element: a.createElement(bn, null),
                    }),
                  ),
                ),
              ),
              a.createElement(
                "footer",
                {
                  className:
                    "sticky bottom-0 z-40 bg-[#000000] text-[#c2ccaa] border-t border-[#c2ccaa]/10",
                },
                a.createElement(
                  "div",
                  {
                    className:
                      "container mx-auto flex flex-wrap items-center justify-center gap-x-4 gap-y-1 px-4 py-2 text-center sm:px-6",
                  },
                  a.createElement(
                    "div",
                    { className: "mt-1" },
                    "© 2026",
                    " ",
                    a.createElement(
                      "span",
                      null,
                      a.createElement(
                        "strong",
                        null,
                        a.createElement(
                          "a",
                          {
                            href: "https://ashserrao.github.io/portfolio/",
                            target: "_blank",
                            rel: "noopener noreferrer",
                            className: "text-[#67C7EB] transition-colors",
                          },
                          "Ashtro Dev",
                        ),
                      ),
                    ),
                    ". v2.0.16 All rights reserved.",
                  ),
                  a.createElement(
                    "div",
                    { className: "flex justify-center space-x-5 sm:ml-2" },
                    a.createElement(
                      l.P.a,
                      {
                        href: "https://github.com/ashserrao",
                        target: "_blank",
                        rel: "noopener noreferrer",
                        whileHover: { scale: 1.1 },
                        whileTap: { scale: 0.95 },
                        className: "hover:text-[#67C7EB] transition-colors",
                      },
                      a.createElement(o.hL4, { className: "w-6 h-6" }),
                    ),
                    a.createElement(
                      l.P.a,
                      {
                        href: "https://www.linkedin.com/in/anush-serrao-31440a16a/",
                        target: "_blank",
                        rel: "noopener noreferrer",
                        whileHover: { scale: 1.1 },
                        whileTap: { scale: 0.95 },
                        className: "hover:text-[#67C7EB] transition-colors",
                      },
                      a.createElement(o.QEs, { className: "w-6 h-6" }),
                    ),
                    a.createElement(
                      l.P.a,
                      {
                        href: "https://www.facebook.com/profile.php?id=100009259891356",
                        target: "_blank",
                        rel: "noopener noreferrer",
                        whileHover: { scale: 1.1 },
                        whileTap: { scale: 0.95 },
                        className: "hover:text-[#67C7EB] transition-colors",
                      },
                      a.createElement(o.iYk, { className: "w-6 h-6" }),
                    ),
                    a.createElement(
                      l.P.a,
                      {
                        href: "https://www.instagram.com/cipher_beast/",
                        target: "_blank",
                        rel: "noopener noreferrer",
                        whileHover: { scale: 1.1 },
                        whileTap: { scale: 0.95 },
                        className: "hover:text-[#67C7EB] transition-colors",
                      },
                      a.createElement(o.ao$, { className: "w-6 h-6" }),
                    ),
                  ),
                ),
              ),
            );
          },
          vn = function () {
            return a.createElement(
              "div",
              { className: "App" },
              a.createElement(
                Ue,
                null,
                a.createElement(
                  Wt,
                  null,
                  a.createElement(Ve, null, a.createElement(En, null)),
                ),
              ),
            );
          };
        var Nn;
        (n
          .createRoot(document.getElementById("root"))
          .render(a.createElement(s.I9, null, a.createElement(vn, null))),
          Nn &&
            Nn instanceof Function &&
            r
              .e(364)
              .then(r.bind(r, 364))
              .then((e) => {
                let {
                  getCLS: t,
                  getFID: r,
                  getFCP: a,
                  getLCP: n,
                  getTTFB: l,
                } = e;
                (t(Nn), r(Nn), a(Nn), n(Nn), l(Nn));
              }));
      },
    },
    o = {};
  function s(e) {
    var t = o[e];
    if (void 0 !== t) return t.exports;
    var r = (o[e] = { exports: {} });
    return (l[e].call(r.exports, r, r.exports, s), r.exports);
  }
  ((s.m = l),
    (e = []),
    (s.O = (t, r, a, n) => {
      if (!r) {
        var l = 1 / 0;
        for (d = 0; d < e.length; d++) {
          ((r = e[d][0]), (a = e[d][1]), (n = e[d][2]));
          for (var o = !0, i = 0; i < r.length; i++)
            (!1 & n || l >= n) && Object.keys(s.O).every((e) => s.O[e](r[i]))
              ? r.splice(i--, 1)
              : ((o = !1), n < l && (l = n));
          if (o) {
            e.splice(d--, 1);
            var c = a();
            void 0 !== c && (t = c);
          }
        }
        return t;
      }
      n = n || 0;
      for (var d = e.length; d > 0 && e[d - 1][2] > n; d--) e[d] = e[d - 1];
      e[d] = [r, a, n];
    }),
    (r = Object.getPrototypeOf
      ? (e) => Object.getPrototypeOf(e)
      : (e) => e.__proto__),
    (s.t = function (e, a) {
      if ((1 & a && (e = this(e)), 8 & a)) return e;
      if ("object" == typeof e && e) {
        if (4 & a && e.__esModule) return e;
        if (16 & a && "function" == typeof e.then) return e;
      }
      var n = Object.create(null);
      s.r(n);
      var l = {};
      t = t || [null, r({}), r([]), r(r)];
      for (var o = 2 & a && e; "object" == typeof o && !~t.indexOf(o); o = r(o))
        Object.getOwnPropertyNames(o).forEach((t) => (l[t] = () => e[t]));
      return ((l.default = () => e), s.d(n, l), n);
    }),
    (s.d = (e, t) => {
      for (var r in t)
        s.o(t, r) &&
          !s.o(e, r) &&
          Object.defineProperty(e, r, { enumerable: !0, get: t[r] });
    }),
    (s.f = {}),
    (s.e = (e) =>
      Promise.all(Object.keys(s.f).reduce((t, r) => (s.f[r](e, t), t), []))),
    (s.u = (e) => "bundle.49239971958313ee0ec7.js"),
    (s.miniCssF = (e) => {}),
    (s.o = (e, t) => Object.prototype.hasOwnProperty.call(e, t)),
    (a = {}),
    (n = "react-taskplanner:"),
    (s.l = (e, t, r, l) => {
      if (a[e]) a[e].push(t);
      else {
        var o, i;
        if (void 0 !== r)
          for (
            var c = document.getElementsByTagName("script"), d = 0;
            d < c.length;
            d++
          ) {
            var m = c[d];
            if (
              m.getAttribute("src") == e ||
              m.getAttribute("data-webpack") == n + r
            ) {
              o = m;
              break;
            }
          }
        (o ||
          ((i = !0),
          ((o = document.createElement("script")).charset = "utf-8"),
          (o.timeout = 120),
          s.nc && o.setAttribute("nonce", s.nc),
          o.setAttribute("data-webpack", n + r),
          (o.src = e)),
          (a[e] = [t]));
        var u = (t, r) => {
            ((o.onerror = o.onload = null), clearTimeout(f));
            var n = a[e];
            if (
              (delete a[e],
              o.parentNode && o.parentNode.removeChild(o),
              n && n.forEach((e) => e(r)),
              t)
            )
              return t(r);
          },
          f = setTimeout(
            u.bind(null, void 0, { type: "timeout", target: o }),
            12e4,
          );
        ((o.onerror = u.bind(null, o.onerror)),
          (o.onload = u.bind(null, o.onload)),
          i && document.head.appendChild(o));
      }
    }),
    (s.r = (e) => {
      ("undefined" != typeof Symbol &&
        Symbol.toStringTag &&
        Object.defineProperty(e, Symbol.toStringTag, { value: "Module" }),
        Object.defineProperty(e, "__esModule", { value: !0 }));
    }),
    (s.p = "./"),
    (() => {
      var e = { 792: 0 };
      ((s.f.j = (t, r) => {
        var a = s.o(e, t) ? e[t] : void 0;
        if (0 !== a)
          if (a) r.push(a[2]);
          else {
            var n = new Promise((r, n) => (a = e[t] = [r, n]));
            r.push((a[2] = n));
            var l = s.p + s.u(t),
              o = new Error();
            s.l(
              l,
              (r) => {
                if (s.o(e, t) && (0 !== (a = e[t]) && (e[t] = void 0), a)) {
                  var n = r && ("load" === r.type ? "missing" : r.type),
                    l = r && r.target && r.target.src;
                  ((o.message =
                    "Loading chunk " + t + " failed.\n(" + n + ": " + l + ")"),
                    (o.name = "ChunkLoadError"),
                    (o.type = n),
                    (o.request = l),
                    a[1](o));
                }
              },
              "chunk-" + t,
              t,
            );
          }
      }),
        (s.O.j = (t) => 0 === e[t]));
      var t = (t, r) => {
          var a,
            n,
            l = r[0],
            o = r[1],
            i = r[2],
            c = 0;
          if (l.some((t) => 0 !== e[t])) {
            for (a in o) s.o(o, a) && (s.m[a] = o[a]);
            if (i) var d = i(s);
          }
          for (t && t(r); c < l.length; c++)
            ((n = l[c]), s.o(e, n) && e[n] && e[n][0](), (e[n] = 0));
          return s.O(d);
        },
        r = (self.webpackChunkreact_taskplanner =
          self.webpackChunkreact_taskplanner || []);
      (r.forEach(t.bind(null, 0)), (r.push = t.bind(null, r.push.bind(r))));
    })(),
    (s.nc = void 0));
  var i = s.O(void 0, [779], () => s(3130));
  i = s.O(i);
})();
