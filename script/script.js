        // Initialize Icons
        lucide.createIcons();

        function downloadFont() {
            window.open("https://github.com/ANNO-Rity/AIRBUS-Logo-Font", "_blank");
        }

        function updatePreview(val) {
            const display = document.getElementById('previewText');
            display.innerText = val || "AIRBUS";
        }