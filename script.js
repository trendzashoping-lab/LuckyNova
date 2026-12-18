
/* ==========================================
   FASHION SHOWCASE
   品牌商品展示网站
   JavaScript 主程序
   ========================================== */


/* ==========================================
   1. 网站初始化
   ========================================== */

document.addEventListener("DOMContentLoaded", function () {

    // 读取商品资料
    var productData = [];

    if (typeof PRODUCTS !== "undefined" && Array.isArray(PRODUCTS)) {
        productData = PRODUCTS;
    }

    // 读取品牌资料
    var brandData = [];

    if (typeof BRANDS !== "undefined" && Array.isArray(BRANDS)) {
        brandData = BRANDS;
    }

    // 当前选择
    var selectedBrand = "全部品牌";
    var selectedCategory = "全部分类";

    // HTML 展示区域
    var brandNavigation = document.getElementById("brandNavigation");
    var categoryNavigation = document.getElementById("categoryNavigation");
    var productGrid = document.getElementById("productGrid");
    var randomGrid = document.getElementById("randomGrid");

    // 检查商品资料
    if (productData.length === 0) {
        console.error("没有读取到商品资料，请检查 products.js。");

        if (productGrid) {
            productGrid.textContent = "暂时没有商品，请检查商品资料。";
        }

        return;
    }


    /* ==========================================
       2. 辅助功能
       ========================================== */

    // 创建 HTML 元素
    function createElement(tagName, className, text) {

        var element = document.createElement(tagName);

        if (className) {
            element.className = className;
        }

        if (text !== undefined && text !== null) {
            element.textContent = text;
        }

        return element;
    }


    // 获取商品品牌
    function getBrand(product) {

        return product.brand || "其他品牌";

    }


    // 获取商品分类
    function getCategory(product) {

        return product.category || "其他";

    }


    // 随机打乱数组
    function shuffleArray(array) {

        var result = array.slice();

        for (var i = result.length - 1; i > 0; i--) {

            var j = Math.floor(Math.random() * (i + 1));

            var temp = result[i];

            result[i] = result[j];

            result[j] = temp;

        }

        return result;

    }


    /* ==========================================
       3. 整理品牌资料
       ========================================== */

    function getAllBrands() {

        var brands = [];

        // 读取 BRANDS 数组
        for (var i = 0; i < brandData.length; i++) {

            var brandName = brandData[i];

            if (typeof brandName === "object" && brandName !== null) {
                brandName = brandName.name || brandName.brand;
            }

            if (brandName && brands.indexOf(brandName) === -1) {
                brands.push(brandName);
            }

        }

        // 自动读取商品里面的品牌
        for (var j = 0; j < productData.length; j++) {

            var name = getBrand(productData[j]);

            if (brands.indexOf(name) === -1) {
                brands.push(name);
            }

        }

        return brands;

    }


    /* ==========================================
       4. 显示品牌导航
       ========================================== */

    function renderBrands() {

        if (!brandNavigation) {
            console.error("找不到 brandNavigation。");
            return;
        }

        brandNavigation.innerHTML = "";

        var allButton = createElement(
            "button",
            "brand-btn",
            "全部品牌"
        );

        if (selectedBrand === "全部品牌") {
            allButton.classList.add("active");
        }

        allButton.addEventListener("click", function () {

            selectedBrand = "全部品牌";
            selectedCategory = "全部分类";

            renderBrands();
            renderCategories();
            renderProducts();

        });

        brandNavigation.appendChild(allButton);

        var brands = getAllBrands();

        for (var i = 0; i < brands.length; i++) {

            (function (brandName) {var button = createElement(
                    "button",
                    "brand-btn",
                    brandName
                );

                if (selectedBrand === brandName) {
                    button.classList.add("active");
                }

                button.addEventListener("click", function () {

                    selectedBrand = brandName;
                    selectedCategory = "全部分类";

                    renderBrands();
                    renderCategories();
                    renderProducts();

                });

                brandNavigation.appendChild(button);

            })(brands[i]);

        }

    }


    /* ==========================================
       5. 显示商品分类
       ========================================== */

    function renderCategories() {

        if (!categoryNavigation) {
            console.error("找不到 categoryNavigation。");
            return;
        }

        categoryNavigation.innerHTML = "";

        var allButton = createElement(
            "button",
            "category-btn",
            "全部分类"
        );

        if (selectedCategory === "全部分类") {
            allButton.classList.add("active");
        }

        allButton.addEventListener("click", function () {

            selectedCategory = "全部分类";

            renderCategories();
            renderProducts();

        });

        categoryNavigation.appendChild(allButton);

        var categories = [];

        for (var i = 0; i < productData.length; i++) {

            var product = productData[i];

            // 只读取当前品牌的分类
            if (
                selectedBrand === "全部品牌" ||
                getBrand(product) === selectedBrand
            ) {

                var categoryName = getCategory(product);

                if (categories.indexOf(categoryName) === -1) {
                    categories.push(categoryName);
                }

            }

        }

        for (var j = 0; j < categories.length; j++) {

            (function (categoryName) {

                var button = createElement(
                    "button",
                    "category-btn",
                    categoryName
                );

                if (selectedCategory === categoryName) {
                    button.classList.add("active");
                }

                button.addEventListener("click", function () {

                    selectedCategory = categoryName;

                    renderCategories();
                    renderProducts();

                });

                categoryNavigation.appendChild(button);

            })(categories[j]);

        }

    }


    /* ==========================================
       6. 商品详情弹窗
       ========================================== */

    function createProductModal() {

        var oldModal = document.getElementById("showcaseModal");

        if (oldModal) {
            return oldModal;
        }

        var modal = createElement("div", "modal");

        modal.id = "showcaseModal";

        modal.style.display = "none";
        modal.style.position = "fixed";
        modal.style.left = "0";
        modal.style.top = "0";
        modal.style.width = "100%";
        modal.style.height = "100%";
        modal.style.backgroundColor = "rgba(0,0,0,0.75)";
        modal.style.zIndex = "9999";
        modal.style.overflowY = "auto";
        modal.style.padding = "25px";
        modal.style.boxSizing = "border-box";

        var content = createElement("div", "modal-content");

        content.style.position = "relative";
        content.style.backgroundColor = "#ffffff";
        content.style.maxWidth = "650px";
        content.style.width = "100%";
        content.style.margin = "30px auto";
        content.style.padding = "25px";
        content.style.borderRadius = "15px";
        content.style.boxSizing = "border-box";

        var closeButton = createElement(
            "button",
            "close-modal",
            "×"
        );

closeButton.type = "button";
        closeButton.style.position = "absolute";
        closeButton.style.right = "15px";
        closeButton.style.top = "10px";
        closeButton.style.fontSize = "30px";
        closeButton.style.border = "none";
        closeButton.style.background = "none";
        closeButton.style.cursor = "pointer";

        var image = createElement("img", "modal-image");

        image.id = "showcaseModalImage";
        image.style.width = "100%";
        image.style.maxHeight = "350px";
        image.style.objectFit = "contain";

        var title = createElement("h2", "modal-title");
        title.id = "showcaseModalTitle";

        var brand = createElement("p", "modal-brand");
        brand.id = "showcaseModalBrand";

        var category = createElement("p", "modal-category");
        category.id = "showcaseModalCategory";

        var price = createElement("h3", "modal-price");
        price.id = "showcaseModalPrice";

        var description = createElement("p", "modal-description");
        description.id = "showcaseModalDescription";

        var video = createElement("video", "modal-video");

        video.id = "showcaseModalVideo";
        video.controls = true;
        video.style.width = "100%";
        video.style.marginTop = "15px";

        var videoSource = document.createElement("source");

        videoSource.id = "showcaseModalVideoSource";
        videoSource.type = "video/mp4";

        video.appendChild(videoSource);

        content.appendChild(closeButton);
        content.appendChild(image);
        content.appendChild(title);
        content.appendChild(brand);
        content.appendChild(category);
        content.appendChild(price);
        content.appendChild(description);
        content.appendChild(video);

        modal.appendChild(content);

        document.body.appendChild(modal);

        closeButton.addEventListener("click", closeProductModal);

        modal.addEventListener("click", function (event) {

            if (event.target === modal) {
                closeProductModal();
            }

        });

        return modal;

    }


    // 打开商品详情
    function openProductModal(product) {

        var modal = createProductModal();

        document.getElementById("showcaseModalImage").src =
            product.image || "";

        document.getElementById("showcaseModalImage").alt =
            product.name || "商品图片";

        document.getElementById("showcaseModalTitle").textContent =
            product.name || "商品名称";

        document.getElementById("showcaseModalBrand").textContent =
            "品牌：" + getBrand(product);

        document.getElementById("showcaseModalCategory").textContent =
            "分类：" + getCategory(product);

        document.getElementById("showcaseModalPrice").textContent =
            "价格：" + (product.price || "请咨询");

        document.getElementById("showcaseModalDescription").textContent =
            product.description || "暂无商品介绍。";

        var video = document.getElementById("showcaseModalVideo");

        var videoSource = document.getElementById(
            "showcaseModalVideoSource"
        );

        if (product.video) {

            videoSource.src = product.video;

            video.style.display = "block";

            video.load();

        } else {

            video.pause();

            videoSource.removeAttribute("src");

            video.load();

            video.style.display = "none";

        }

        modal.style.display = "block";

        document.body.style.overflow = "hidden";

    }


    // 关闭商品详情
    function closeProductModal() {

        var modal = document.getElementById("showcaseModal");

        if (modal) {

            modal.style.display = "none";

            var video = document.getElementById("showcaseModalVideo");

            if (video) {
                video.pause();
            }

        }

        document.body.style.overflow = "";

    }


    // 按下 ESC 关闭弹窗
    document.addEventListener("keydown", function (event) {if (event.key === "Escape") {
            closeProductModal();
        }

    });


    /* ==========================================
       7. 显示商品卡片
       ========================================== */

    function renderProducts() {

        if (!productGrid) {
            console.error("找不到 productGrid。");
            return;
        }

        productGrid.innerHTML = "";

        var filteredProducts = [];

        // 根据品牌和分类筛选商品
        for (var i = 0; i < productData.length; i++) {

            var product = productData[i];

            var matchBrand =
                selectedBrand === "全部品牌" ||
                getBrand(product) === selectedBrand;

            var matchCategory =
                selectedCategory === "全部分类" ||
                getCategory(product) === selectedCategory;

            if (matchBrand && matchCategory) {
                filteredProducts.push(product);
            }

        }

        // 没有商品时显示提示
        if (filteredProducts.length === 0) {

            var emptyMessage = createElement(
                "p",
                "empty-message",
                "这个分类暂时没有商品。"
            );

            productGrid.appendChild(emptyMessage);

            return;

        }

        // 创建商品卡片
        for (var j = 0; j < filteredProducts.length; j++) {

            (function (product) {

                var card = createElement("div", "product-card");

                var image = createElement("img", "product-image");

                image.src = product.image || "";
                image.alt = product.name || "商品图片";
                image.loading = "lazy";

                var info = createElement("div", "product-info");

                var brand = createElement(
                    "p",
                    "product-brand",
                    getBrand(product)
                );

                var name = createElement(
                    "h3",
                    "product-name",
                    product.name || "未命名商品"
                );

                var category = createElement(
                    "p",
                    "product-category",
                    getCategory(product)
                );

                var price = createElement(
                    "p",
                    "product-price",
                    product.price || "价格请咨询"
                );

                var button = createElement(
                    "button",
                    "view-product-btn",
                    "查看商品详情"
                );

                button.type = "button";

                button.addEventListener("click", function () {
                    openProductModal(product);
                });

                card.addEventListener("click", function (event) {

                    if (event.target !== button) {
                        openProductModal(product);
                    }

                });

                info.appendChild(brand);
                info.appendChild(name);
                info.appendChild(category);
                info.appendChild(price);
                info.appendChild(button);

                card.appendChild(image);
                card.appendChild(info);

                productGrid.appendChild(card);

            })(filteredProducts[j]);

        }

    }


    /* ==========================================
       8. 首页随机精选商品
       ========================================== */

    function renderRandomProducts() {

        if (!randomGrid) {
            console.warn("没有找到 randomGrid 随机商品区域。");
            return;
        }

        randomGrid.innerHTML = "";

        var randomProducts = shuffleArray(productData);

        randomProducts = randomProducts.slice(0, 3);

        for (var i = 0; i < randomProducts.length; i++) {

            (function (product) {

                var card = createElement("div", "random-card");

                var image = createElement("img", "random-image");

                image.src = product.image || "";
                image.alt = product.name || "精选商品";
                image.loading = "lazy";
                var name = createElement(
                    "h3",
                    "random-name",
                    product.name || "精选商品"
                );

                card.appendChild(image);
                card.appendChild(name);

                card.addEventListener("click", function () {
                    openProductModal(product);
                });

                randomGrid.appendChild(card);

            })(randomProducts[i]);

        }

    }


    /* ==========================================
       9. 联系方式
       ========================================== */

    function renderContact() {

        if (typeof CONTACT_INFO === "undefined") {
            return;
        }

        if (!Array.isArray(CONTACT_INFO)) {
            return;
        }

        var contactArea =
            document.getElementById("contactLinks") ||
            document.getElementById("contactInfo");

        if (!contactArea) {
            return;
        }

        contactArea.innerHTML = "";

        for (var i = 0; i < CONTACT_INFO.length; i++) {

            var contact = CONTACT_INFO[i];

            var link = document.createElement("a");

            link.className = "contact-link";

            link.textContent =
                contact.label || contact.type || contact.name || "联系我们";

            link.href = contact.url || contact.value || "#";

            if (link.href !== "#") {

                link.target = "_blank";

                link.rel = "noopener noreferrer";

            }

            contactArea.appendChild(link);

        }

    }


    /* ==========================================
       10. 启动网站所有功能
       ========================================== */

    renderBrands();

    renderCategories();

    renderProducts();

    renderRandomProducts();

    renderContact();

    console.log("FASHION SHOWCASE 网站初始化成功！");
    console.log("商品数量：" + productData.length);
    console.log("品牌数量：" + getAllBrands().length);

});