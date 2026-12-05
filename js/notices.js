/* ==========================================================================
   notices.js — FBR Notices page: renders the cards from notices-data.js, then adds
   search, section filter, expand/collapse, copy and print (original plugin behaviour).
   ========================================================================== */
(function () {
  "use strict";

  function esc(s) {
    return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
  }

  function renderCards() {
    var grid = document.querySelector(".notices-grid");
    var data = window.NOTICES_DATA || [];
    if (!grid) return;
    grid.innerHTML = data.map(function (n) {
      var search = (n.section + " " + n.title + " " + n.category + " " + n.detail).toLowerCase();
      return '<article class="notice-card" data-search="' + esc(search) + '" data-category="' + esc(n.category) +
        '" data-section="' + esc(n.section) + '">' +
        '<button class="notice-toggle" type="button" aria-expanded="false"><span><b>Section / Rule ' + esc(n.section) +
        '</b> \u2014 ' + esc(n.title) + '</span><em>' + esc(n.category) + '</em><strong>+</strong></button>' +
        '<div class="notice-body"><h3>Section / Rule Detail</h3><p>' + esc(n.detail) + '</p>' +
        '<h3>Draft Reply \u2014 Ready Reference</h3><textarea class="notice-reply" readonly>' + esc(n.reply) + '</textarea>' +
        '<div class="notice-actions"><button type="button" class="notice-copy">Copy Draft</button>' +
        '<button type="button" class="notice-print">Print Draft</button></div></div></article>';
    }).join("");
  }

  /* small non-blocking message (replaces the browser alert box) */
  function showToast(message) {
    var t = document.createElement("div");
    t.className = "notices-toast";
    t.setAttribute("role", "status");
    t.textContent = message;
    document.body.appendChild(t);
    setTimeout(function () { t.classList.add("hide"); }, 2200);
    setTimeout(function () { t.remove(); }, 2700);
  }

  renderCards();

    function initNoticesApp(app) {
        if (app.dataset.noticesInitialized === "1") {
            return;
        }
        app.dataset.noticesInitialized = "1";

        const cards = Array.from(app.querySelectorAll(".notice-card"));
        const search = app.querySelector(".notices-search");
        const section = app.querySelector(".notices-section");
        const empty = app.querySelector(".notices-empty");

        if (!search || !section || !empty) {
            return;
        }

        Array.from(new Set(cards.map((card) => card.dataset.section || "")))
            .filter(Boolean)
            .sort((a, b) => {
                const aNumber = parseInt(a, 10);
                const bNumber = parseInt(b, 10);
                if (aNumber !== bNumber) {
                    return aNumber - bNumber;
                }
                return a.localeCompare(b, undefined, { numeric: true, sensitivity: "base" });
            })
            .forEach((value) => {
                const option = document.createElement("option");
                option.value = value;
                option.textContent = "Section / Rule " + value;
                section.appendChild(option);
            });

        cards.forEach((card) => {
            const toggle = card.querySelector(".notice-toggle");
            const copyButton = card.querySelector(".notice-copy");
            const printButton = card.querySelector(".notice-print");
            const reply = card.querySelector(".notice-reply");

            if (toggle) {
                toggle.addEventListener("click", function () {
                    const isOpen = card.classList.toggle("open");
                    toggle.setAttribute("aria-expanded", isOpen ? "true" : "false");
                    const icon = toggle.querySelector("strong");
                    if (icon) {
                        icon.textContent = isOpen ? "−" : "+";
                    }
                });
            }

            if (copyButton && reply) {
                copyButton.addEventListener("click", async function () {
                    const text = reply.value;
                    let copied = false;

                    if (navigator.clipboard && window.isSecureContext) {
                        try {
                            await navigator.clipboard.writeText(text);
                            copied = true;
                        } catch (error) {
                            copied = false;
                        }
                    }

                    if (!copied) {
                        reply.removeAttribute("readonly");
                        reply.focus();
                        reply.select();
                        try {
                            copied = document.execCommand("copy");
                        } catch (error) {
                            copied = false;
                        }
                        reply.setAttribute("readonly", "readonly");
                        window.getSelection().removeAllRanges();
                    }

                    showToast(copied ? "Draft copied to clipboard." : "Unable to copy automatically. Please select and copy the draft manually.");
                });
            }

            if (printButton && reply) {
                printButton.addEventListener("click", function () {
                    const printWindow = window.open("", "_blank");
                    if (!printWindow) {
                        showToast("The print window was blocked by your browser. Please allow pop-ups and try again.");
                        return;
                    }

                    const escaped = reply.value
                        .replace(/&/g, "&amp;")
                        .replace(/</g, "&lt;")
                        .replace(/>/g, "&gt;");

                    printWindow.document.open();
                    printWindow.document.write(
                        "<!doctype html><html><head><meta charset=\"utf-8\"><title>Draft Reply</title>" +
                        "<style>body{font-family:Arial,sans-serif;padding:30px;white-space:pre-wrap;line-height:1.6}</style>" +
                        "</head><body>" + escaped + "</body></html>"
                    );
                    printWindow.document.close();
                    printWindow.focus();
                    printWindow.print();
                });
            }
        });

        function filterCards() {
            const query = search.value.toLowerCase().trim();
            const selectedSection = section.value;
            let visible = 0;

            cards.forEach((card) => {
                const searchable = (card.dataset.search || "").toLowerCase();
                const cardSection = card.dataset.section || "";
                const matches = (!query || searchable.includes(query)) &&
                    (!selectedSection || cardSection === selectedSection);

                card.hidden = !matches;
                if (matches) {
                    visible += 1;
                }
            });

            empty.hidden = visible !== 0;
        }

        search.addEventListener("input", filterCards);
        section.addEventListener("change", filterCards);
    }

    function initAllNoticesApps() {
        document.querySelectorAll(".notices-wrap").forEach(initNoticesApp);
    }

    if (document.readyState === "loading") {
        document.addEventListener("DOMContentLoaded", initAllNoticesApps);
    } else {
        initAllNoticesApps();
    }
})();
