(() => {
    "use strict";

    const PRIMARY_BUTTON = "fluent-PrimaryButton";
    const BUTTON = "fluent-Button";

    const TEXT_BOX = "fluent-TextBox";
    const TEXT_BOX_WRAP = "fluent-TextBox-wrap";


    // ContentDialog 按钮预设
    const OK = Object.freeze([
        { text: "确定", value: "OK", primary: true }
    ]);

    const OKCancel = Object.freeze([
        { text: "确定", value: "OK", primary: true },
        { text: "取消", value: "Cancel" }
    ]);

    const YesNo = Object.freeze([
        { text: "是", value: "Yes", primary: true },
        { text: "否", value: "No" }
    ]);

    const YesNoCancel = Object.freeze([
        { text: "是", value: "Yes", primary: true },
        { text: "否", value: "No" },
        { text: "取消", value: "Cancel" }
    ]);

    // ContentDialog 公共 API
    const ContentDialog = (() => {
        let activeMask = null;
        let dialogId = 0;

        function show(content, title, buttons = OK) {
            if (activeMask) return Promise.resolve(null);

            return new Promise(resolve => {
                const previousFocus = document.activeElement;
                const mask = document.createElement("div");
                mask.className = "fluent-DialogMask";
                mask.setAttribute("data-content-dialog", "");
                
                const dialog = document.createElement("div");
                dialog.className = "fluent-Dialog";
                dialog.setAttribute("role", "dialog");
                dialog.setAttribute("aria-modal", "true");

                const body = document.createElement("div");
                body.className = "fluent-Dialog__body";

                const heading = document.createElement("div");
                heading.className = "fluent-Dialog__title";
                heading.id = `fluent-content-dialog-title-${++dialogId}`;
                heading.textContent = title ?? "";
                dialog.setAttribute("aria-labelledby", heading.id);

                const message = document.createElement("div");
                message.className = "fluent-Dialog__content";
                message.textContent = content ?? "";

                body.append(heading, message);

                const buttonGroup = document.createElement("div");
                buttonGroup.className = "fluent-Dialog__buttons";

                let closed = false;

                function close(result) {
                    if (closed) return;
                    closed = true;

                    mask.classList.remove("fluent-DialogMask--enter");
                    mask.classList.add("fluent-DialogMask--leave");
                    dialog.classList.remove("fluent-Dialog--enter");
                    dialog.classList.add("fluent-Dialog--leave");

                    document.removeEventListener("keydown", handleKeyDown);

                    window.setTimeout(() => {
                        mask.remove();
                        if (activeMask === mask) activeMask = null;
                        if (previousFocus instanceof HTMLElement && previousFocus.isConnected) {
                            previousFocus.focus();
                        }
                        resolve(result);
                    }, 100);
                }

                function handleKeyDown(event) {
                    if (event.key === "Escape") {
                        event.preventDefault();
                        close(null);
                    }
                }

                for (const item of buttons) {
                    const button = document.createElement("button");
                    button.type = "button";
                    button.className = item.primary
                        ? "fluent-Button fluent-PrimaryButton"
                        : "fluent-Button";
                    button.textContent = item.text;
                    button.addEventListener("click", () => close(item.value));
                    buttonGroup.append(button);
                }

                dialog.append(body, buttonGroup);
                mask.append(dialog);

                mask.addEventListener("click", event => {
                    if (event.target === mask) close(null);
                });

                document.addEventListener("keydown", handleKeyDown);
                document.body.append(mask);
                activeMask = mask;

                requestAnimationFrame(() => {
                    if (!mask.isConnected || closed) return;
                    mask.classList.add("fluent-DialogMask--enter");
                    dialog.classList.add("fluent-Dialog--enter");
                    buttonGroup.querySelector("button")?.focus();
                });
            });
        }

        return Object.freeze({ Show: show });
    })();

    window.ContentDialog = ContentDialog;
    window.OK = OK;
    window.OKCancel = OKCancel;
    window.YesNo = YesNo;
    window.YesNoCancel = YesNoCancel;

    // 主要按钮继承普通按钮
    function processPrimaryButton(element) {
        if (
            element instanceof HTMLElement &&
            element.classList.contains(PRIMARY_BUTTON)
        ) {
            element.classList.add(BUTTON);
        }
    }

    // 文本框焦点样式
    function processTextBox(element) {
        if (
            !(element instanceof HTMLElement) ||
            !element.classList.contains(TEXT_BOX)
        ) {
            return;
        }

        // 已经有容器 不重复包装
        if (element.parentElement?.classList.contains(TEXT_BOX_WRAP)) {
            return;
        }

        const wrapper = document.createElement("div");
        wrapper.className = TEXT_BOX_WRAP;

        element.parentNode.insertBefore(wrapper, element);
        wrapper.appendChild(element);
    }

    // 处理单个元素及其后代
    function processElement(element) {
        if (!(element instanceof HTMLElement)) return;

        processPrimaryButton(element);
        processTextBox(element);

        element.querySelectorAll(`.${PRIMARY_BUTTON}`).forEach(
            processPrimaryButton
        );

        element.querySelectorAll(`.${TEXT_BOX}`).forEach(
            processTextBox
        );
    }

    function initialize() {
        // 初始化现有控件
        processElement(document.body);

        // 监听动态添加的控件和class变化
        const observer = new MutationObserver(mutations => {
            for (const mutation of mutations) {
                if (mutation.type === "childList") {
                    mutation.addedNodes.forEach(processElement);
                }

                if (
                    mutation.type === "attributes" &&
                    mutation.target instanceof HTMLElement
                ) {
                    processElement(mutation.target);
                }
            }
        });

        observer.observe(document.body, {
            childList: true,
            subtree: true,
            attributes: true,
            attributeFilter: ["class"]
        });
    }

    // 兼容在head中引入
    if (document.readyState === "loading") {
        document.addEventListener("DOMContentLoaded", initialize, {
            once: true
        });
    } else {
        initialize();
    }
})();