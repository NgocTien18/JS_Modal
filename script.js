const $ = document.querySelector.bind(document);
const $$ = document.querySelectorAll.bind(document);

function Modal(options = {}) {
  const {
    templateId,
    destroyOnClose = true,
    cssClass = [],
    closeMethods = ["button", "overlay", "escape"],
  } = options;

  const template = $(`#${templateId}`);
  if (!template) {
    console.error(`#${templateId} does not exits!`);
    return;
  }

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

  // Hàm đóng Modal
  this.close = (destroy = destroyOnClose) => {
    this._backdrop.classList.remove("show");
    document.body.classList.remove("no-scroll");
    this._backdrop.addEventListener("transitionend", () => {
      if (this._backdrop && destroy) {
        this._backdrop.remove();
        this._backdrop = null;
      }

      document.body.classList.remove("no-scroll");
      document.body.style.paddingRight = "";
    });
  };
  this._allowButtonClose = closeMethods.includes("button");
  this._allowOverlayClose = closeMethods.includes("overlay");
  this._allowEscapeClose = closeMethods.includes("escape");

  this.destroy = () => {
    this.close(true);
  };

  // Set Modal
  this._build = () => {
    const content = template.content.cloneNode(true);
    // create Elements
    this._backdrop = document.createElement("div");
    this._backdrop.className = "modal-backdrop";

    const modalContainer = document.createElement("div");
    modalContainer.className = "modal-container";

    cssClass.forEach((className) => {
      if (typeof className === "string") {
        modalContainer.classList.add(className);
      }
    });

    if (this._allowButtonClose) {
      const closeBtn = document.createElement("button");
      closeBtn.className = "modal-close";
      closeBtn.innerHTML = "&times;";

      modalContainer.append(closeBtn);
      // close = btn
      closeBtn.onclick = () => this.close();
    }

    const modalContent = document.createElement("div");
    modalContent.className = "modal-content";

    // append Elements
    modalContent.append(content);
    modalContainer.append(modalContent);
    this._backdrop.append(modalContainer);
    document.body.insertBefore(this._backdrop, $("script"));
  };

  this.open = () => {
    if (!this._backdrop) {
      this._build();
    }
    setTimeout(() => {
      this._backdrop.classList.add("show");
    }, 200);

    // Attack event listeners
    // close = overlay
    if (this._allowOverlayClose) {
      this._backdrop.onclick = (e) => {
        if (e.target === this._backdrop) {
          this.close();
        }
      };
    }
    // close = esc
    if (this._allowEscapeClose) {
      document.addEventListener("keydown", (e) => {
        if (e.key === "Escape") {
          this.close();
        }
      });
    }
    // Không cho lăn con trỏ khi mở modal
    document.body.classList.add("no-scroll");
    document.body.style.paddingRight = getScrollBarWidth() + "px";
    return this._backdrop;
  };
}

// Open modal-1
const modal1 = new Modal({
  templateId: "modal-1",
  destroyOnClose: false,
  cssClass: ["img"],
});
$("#open-modal-1").onclick = () => {
  const modalElement = modal1.open();
};

// Open modal-2
const modal2 = new Modal({
  templateId: "modal-2",
  closeMethods: ["button", "escape"],
  cssClass: ["login"],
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
