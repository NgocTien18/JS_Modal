const $ = document.querySelector.bind(document);
const $$ = document.querySelectorAll.bind(document);

function Modal(options = {}) {
  const { templateId, closeMethods = ["button", "overlay", "escape"] } =
    options;

  const template = $(`#${templateId}`);
  if (!template) {
    console.error(`#${templateId} does not exits!`);
    return;
  }
  // Hàm đóng modal
  this._allowButtonClose = closeMethods.includes("button");
  this._allowOverlayClose = closeMethods.includes("overlay");
  this._allowEscapeClose = closeMethods.includes("escape");

  // Hàm tính dộ rộng của thanh scrollBar
  let _scrollBarWidth;
  function getScrollBarWidth() {
    if (!_scrollBarWidth === undefined) {
      return _scrollBarWidth;
    }
    const scrollBar = document.createElement("div");
    document.body.append(scrollBar);
    Object.assign(scrollBar.style, {
      overflow: "scroll",
      position: "absolute",
      right: "-99999px",
    });
    const scrollBarWidth = scrollBar.offsetWidth - scrollBar.clientWidth;
    document.body.removeChild(scrollBar);
    _scrollBarWidth = scrollBarWidth;
    return _scrollBarWidth;
  }
  // Set Modal
  this.open = () => {
    const content = template.content.cloneNode(true);
    // create Elements
    const modalBackdrop = document.createElement("div");
    modalBackdrop.className = "modal-backdrop";

    const modalContainer = document.createElement("div");
    modalContainer.className = "modal-container";

    if (this._allowButtonClose) {
      const closeBtn = document.createElement("button");
      closeBtn.className = "modal-close";
      closeBtn.innerHTML = "&times;";

      modalContainer.append(closeBtn);
      // close = btn
      closeBtn.onclick = () => this.close(modalBackdrop);
    }

    const modalContent = document.createElement("div");
    modalContent.className = "modal-content";

    // append Elements
    modalContent.append(content);
    modalContainer.append(modalContent);
    modalBackdrop.append(modalContainer);
    document.body.insertBefore(modalBackdrop, $("script"));

    setTimeout(() => {
      modalBackdrop.classList.add("show");
    }, 200);

    // Attack event listeners
    // close = overlay
    if (this._allowOverlayClose) {
      modalBackdrop.onclick = (e) => {
        if (e.target === modalBackdrop) {
          this.close(modalBackdrop);
        }
      };
    }
    // close = esc
    if (this._allowEscapeClose) {
      document.addEventListener("keydown", (e) => {
        if (e.key === "Escape") {
          this.close(modalBackdrop);
        }
      });
    }
    // Không cho lăn con trỏ khi mở modal
    document.body.classList.add("no-scroll");
    document.body.style.paddingRight = getScrollBarWidth() + "px";
    return modalBackdrop;
  };

  // Hàm đóng Modal
  this.close = (modalTarget) => {
    modalTarget.classList.remove("show");
    document.body.classList.remove("no-scroll");
    modalTarget.addEventListener("transitionend", () => {
      modalTarget.remove();
    });
  };
}

// Open modal-1
const modal1 = new Modal({
  templateId: "modal-1",
});
$("#open-modal-1").onclick = () => {
  const modalElement = modal1.open();
  const img = modalElement.querySelector("img");
  console.log(img);
};

// Open modal-2
const modal2 = new Modal({
  templateId: "modal-2",
  closeMethods: ["button", "escape"],
});
$("#open-modal-2").onclick = () => {
  const modalElement = modal2.open({});
  // Nhận dữ liệu form
  /** Cách làm
   * từ openModal return về chính nó .
   * sau đó muốn lấy phần tử nào chỉ cần querySelector vào phần tử đó
   */
  const form = modalElement.querySelector("#login-form");
  form.addEventListener("submit", (e) => {
    e.preventDefault(); /**Loại bỏ hành vi reset trang của submit */
    const dataForm = {
      email: form.querySelector("#email").value.trim(),
      password: form.querySelector("#password").value.trim(),
    };

    console.log(dataForm);
  });
};
