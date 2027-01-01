(() => {
    "use strict";

    const PRIMARY_BUTTON = "fluent-PrimaryButton";
    const BUTTON = "fluent-Button";

    const TEXT_BOX = "fluent-TextBox";
    const TEXT_BOX_WRAP = "fluent-TextBox-wrap";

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