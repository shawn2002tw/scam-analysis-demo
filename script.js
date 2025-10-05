document.addEventListener("DOMContentLoaded", function () {
    const infoButton = document.getElementById("infoButton");
    const infoText = document.getElementById("infoText");
    const inputText = document.getElementById("inputText");
    const submitButton = document.getElementById("submitButton");
    const displayInputContent = document.getElementById("displayInputContent");
    const checkKeywordsForm = document.getElementById("checkKeywordsForm");
    const hiddenUserMessage = document.getElementById("hiddenUserMessage");
    const bertResult = document.getElementById("bertResult");
    const gptResult = document.getElementById("gptResult");
    const scamProbability = document.getElementById("scamProbability");
    const riskMessage = document.getElementById("riskMessage");
    const gptResultMessage = document.getElementById("gptResultMessage");
    const errorMessage = document.getElementById("errorMessage");
    const saveAnalysisForm = document.getElementById("saveAnalysisForm");
    const saveButton = document.getElementById("saveButton");
    const titleInput = document.getElementById("title");
    const titleError = document.getElementById("titleError");

    // info 按鈕
    infoButton.addEventListener("click", () => {
        infoText.style.display = (infoText.style.display === "none" || infoText.style.display === "") ? "block" : "none";
    });

    // 提交分析
    submitButton.addEventListener("click", () => {
        const text = inputText.value.trim();
        if(text === "") {
            alert("請輸入分析內容！");
            return;
        }
        if(text.length > 256){
            alert("輸入文字不能超過256字！");
            return;
        }

        submitButton.disabled = true;
        submitButton.textContent = "處理中，請稍候...";

        // 模擬後端分析延遲
        setTimeout(() => {
            displayInputContent.textContent = text;
            hiddenUserMessage.value = text;
            checkKeywordsForm.style.display = "block";

            const analysisType = document.querySelector('input[name="analysisType"]:checked').value;

            // 模擬分析結果
            if(analysisType === "Type1") {
                const probability = Math.floor(Math.random()*100);
                scamProbability.textContent = `詐騙的機率：${probability}%`;
                if(probability >= 70) riskMessage.textContent = "高風險！請小心詐騙。";
                else if(probability >= 40) riskMessage.textContent = "中風險，需注意。";
                else riskMessage.textContent = "低風險。";
                // 設定顏色
                let color = probability >= 70 ? "#dc3545" : (probability >= 40 ? "#ffc107" : "#28a745");
                scamProbability.style.color = color;
                riskMessage.style.color = color;

                bertResult.style.display = "block";
                gptResult.style.display = "none";
            } else {
                gptResultMessage.textContent = `AI報告: 這段文字可能包含詐騙訊息，請仔細辨識。`;
                bertResult.style.display = "none";
                gptResult.style.display = "block";
            }

            saveAnalysisForm.style.display = "block";
            submitButton.disabled = false;
            submitButton.textContent = "提交";

        }, 1000); // 1秒延遲
    });

    // 保存分析
    saveButton.addEventListener("click", () => {
        const title = titleInput.value.trim();
        if(title === ""){
            titleError.style.display = "inline";
            return;
        }
        titleError.style.display = "none";

        if(confirm("您確定要保存這個分析結果嗎？(您至多能夠查看最新的8比分析結果)")) {
            saveButton.disabled = true;
            saveButton.textContent = "保存中，請稍候...";
            setTimeout(() => {
                alert("分析結果已保存 (模擬操作)");
                saveButton.disabled = false;
                saveButton.textContent = "保存分析結果";
                titleInput.value = "";
            }, 500);
        }
    });

});