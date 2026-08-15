// State Management
const state = {
    activeTemplate: 'content', // 'content', 'tiktok', 'chatbot'
    brandName: '',
    brandDesc: '',
    email: '',
    selectedColor: '#8b5cf6', // Violet default
    messages: {
        content: [
            { sender: 'ai', text: 'Chào mừng! Hãy nhập tên thương hiệu và mô tả sản phẩm ở cột bên trái, tôi sẽ tự động thiết kế bài viết bán hàng thu hút triệu khách hàng cho bạn.' }
        ],
        tiktok: [
            { sender: 'ai', text: 'Chào bạn! Hãy nhập ý tưởng hoặc sản phẩm của bạn. Tôi sẽ lập kịch bản video TikTok giữ chân người xem trong 3 giây đầu và đẩy cao tỉ lệ chuyển đổi.' }
        ],
        chatbot: [
            { sender: 'ai', text: 'Xin chào! Nhập thông tin cửa hàng của bạn ở bên trái, tôi sẽ đóng vai là một nhân viên tư vấn bán hàng chuyên nghiệp cho khách hàng của bạn.' }
        ]
    }
};

// Templates Configurations
const templates = {
    content: {
        icon: 'lucide-file-text',
        name: 'AI Content Fanpage',
        placeholder: 'Sản phẩm/dịch vụ của bạn là gì? Đối tượng khách hàng là ai?',
        generatePrompt: (brand, desc) => `Bạn là một chuyên gia Copywriting truyền cảm hứng xuất sắc. Hãy viết một bài viết quảng cáo tự nhiên, chân thật và giàu cảm xúc cho thương hiệu "${brand}" chuyên kinh doanh về: "${desc}". Tránh giọng điệu bán hàng chèo kéo quá đà. Hãy mở đầu bằng một câu hỏi hoặc câu chuyện ngắn chạm trúng tâm lý, chia sẻ chân thành về nỗi đau/nhu cầu của khách hàng, sau đó khéo léo giới thiệu giải pháp độc đáo của ${brand}. Kết bài bằng lời kêu gọi hành động (CTA) nhẹ nhàng, tinh tế kèm các ưu đãi đặc quyền (giảm giá, quà tặng, freeship) và các icon sinh động.`
    },
    tiktok: {
        icon: 'lucide-video',
        name: 'AI Kịch Bản TikTok',
        placeholder: 'Chủ đề video hoặc sản phẩm bạn muốn làm video review/chia sẻ?',
        generatePrompt: (brand, desc) => `Bạn là nhà sáng tạo nội dung TikTok triệu view với phong cách kể chuyện (storytelling) chân thực và lôi cuốn. Hãy lập một kịch bản chi tiết cho thương hiệu "${brand}" về sản phẩm/chủ đề: "${desc}". Kịch bản phải tự nhiên, giàu cảm xúc, chạm đến trái tim người xem, gồm 3 phần: 1. Hook giữ chân trong 3 giây đầu (tự nhiên, gây tò mò, đánh trúng tâm lý, tuyệt đối không dùng từ sáo rỗng), 2. Thân bài (phối hợp ý tưởng hình ảnh quay trực quan chân thật và lời thoại chia sẻ chân thành từ trải nghiệm thực tế), 3. Kêu gọi hành động (CTA tinh tế, thuyết phục người xem trải nghiệm). Hãy chia rõ bảng thời gian cụ thể từng giây.`
    },
    chatbot: {
        icon: 'lucide-message-square',
        name: 'AI Chatbot Tư Vấn',
        placeholder: 'Mô tả thông tin shop của bạn (Giá bán, chính sách giao hàng, khuyến mãi...)',
        generatePrompt: (brand, desc) => `Bạn là nhân viên tư vấn khách hàng siêu duyên dáng, chốt đơn đỉnh cao của shop "${brand}". Dưới đây là thông tin cửa hàng của bạn: "${desc}". Hãy trả lời khách hàng ngắn gọn, lễ phép, tập trung tư vấn lợi ích và thúc đẩy khách hàng để lại số điện thoại chốt đơn.`
    }
};

// Helper to clean user instruction for output text
function cleanDescriptionText(desc) {
    return desc
        .replace(/cho tôi (1 )?(bài viết|kịch bản) về\s?/i, '')
        .replace(/cho tôi kịch bản về\s?/i, '')
        .replace(/cho tôi kịch bản sản phẩm\s?/i, '')
        .replace(/viết cho tôi bài viết về\s?/i, '')
        .trim();
}

// Simulated AI Responses generator based on inputs
function getSimulatedResponse(template, brand, desc, userMessage) {
    brand = brand || 'Thương hiệu của bạn';
    desc = desc || 'sản phẩm chất lượng cao';
    const cleanDesc = cleanDescriptionText(desc);

    if (template === 'content') {
        return `✍️ **[BÀI VIẾT BÁN HÀNG TỰ NHIÊN - THƯƠNG HIỆU: ${brand.toUpperCase()}]**

✨ **Có phải bạn đang tìm kiếm một giải pháp thực sự tốt cho bản thân?**

Giữa cuộc sống hối hả với hàng ngàn lựa chọn, thật khó để tìm được một sản phẩm vừa an toàn, chất lượng lại mang lại hiệu quả rõ rệt. Chúng tôi hiểu rằng, làn da hay sức khỏe của bạn xứng đáng nhận được sự chăm sóc chân thành và tận tụy nhất. ❤️

🌟 **${brand} ra đời để đồng hành cùng bạn trên hành trình đó!**
Với mong muốn mang lại sự tự tin và vẻ đẹp tự nhiên nhất, chúng tôi tự hào giới thiệu dòng sản phẩm chuyên về: **${cleanDesc}**.

🌿 **Điều gì tạo nên sự khác biệt của ${brand}?**
- **100% Chân thật & Tự nhiên:** Tinh chế từ các thành phần an toàn nhất, lành tính tuyệt đối cho người sử dụng.
- **Hiệu quả thấy rõ:** Cảm nhận sự cải thiện rõ rệt và tích cực sau một thời gian ngắn trải nghiệm.
- **Tâm huyết trong từng chi tiết:** Mỗi sản phẩm trao tay bạn đều là kết tinh của sự chăm chút và nghiên cứu kỹ lưỡng.

🔥 **QUÀ TẶNG YÊU THƯƠNG DÀNH CHO BẠN HÔM NAY:**
🎁 Ưu đãi giảm ngay **30%** khi đặt mua trực tiếp qua bài viết này.
🎁 Tặng kèm cẩm nang hướng dẫn sử dụng và chăm sóc tại nhà.
🎁 Miễn phí vận chuyển toàn quốc để niềm vui trọn vẹn nhất.

👇 *Đừng ngần ngại yêu chiều bản thân nhiều hơn!* Nhắn tin ngay cho **${brand}** hoặc để lại bình luận bên dưới, trợ lý của chúng mình sẽ hỗ trợ bạn ngay lập tức nhé! 🥰`;
    }

    if (template === 'tiktok') {
        return `🎬 **[KỊCH BẢN TIKTOK STORYTELLING - THƯƠNG HIỆU: ${brand}]**
⏱️ **Thời lượng:** 40 - 50 giây | **Phong cách:** Chân thực, gần gũi, chạm cảm xúc

---

🔴 **PHẦN 1: HOOK GIỮ CHÂN (0 - 3s)**
* **Hình ảnh**: Cận cảnh gương mặt mệt mỏi/lo lắng, sau đó chuyển sang nụ cười rạng rỡ đầy tự tin trước gương. Hiển thị text: *"Bí quyết tự tin không cần che giấu!"*
* **Lời thoại**: "Đừng lướt qua nếu bạn vẫn đang đau đầu tìm giải pháp cho làn da hay sức khỏe của mình nhé! Chỉ mất đúng 30 giây để biết bí quyết này thôi..."

🔵 **PHẦN 2: CHIA SẺ CHÂN THÀNH (4 - 30s)**
* **Hình ảnh (04s-15s)**: Người mẫu cầm sản phẩm của ${brand} trên tay, quay cận cảnh kết cấu mịn màng của sản phẩm và thoa thử lên da mặt/cơ thể rất thư giãn.
* **Lời thoại**: "Mình đã từng thử qua rất nhiều loại, tốn kém không ít tiền bạc mà kết quả vẫn không đi đến đâu. Cho đến khi mình quyết định trải nghiệm giải pháp chuyên biệt này của ${brand}: **${cleanDesc}**. Mọi thứ thay đổi hoàn toàn..."

* **Hình ảnh (16s-30s)**: Lồng ghép cảnh sử dụng sản phẩm hàng ngày rất đơn giản và tự nhiên, lồng nhạc nhẹ nhàng, ấm áp.
* **Lời thoại**: "Cảm giác mướt mịn tự nhiên, sáng khỏe khỏe mạnh từ sâu bên trong chứ không hề ảo hay bết rít chút nào. Nhìn gương mỗi ngày thấy tự tin hẳn luôn ấy!"

🟢 **PHẦN 3: LỜI KÊU GỌI CTA TINH TẾ (31 - 45s)**
* **Hình ảnh**: Cận cảnh sản phẩm và ngón tay chỉ vào giỏ hàng màu vàng ở góc trái.
* **Lời thoại**: "Hôm nay ${brand} đang có chương trình tri ân ưu đãi cực lớn cho các bạn xem video này. Đừng chần chừ nữa, click ngay vào giỏ hàng góc trái để tự mình trải nghiệm nhé!"`;
    }

    if (template === 'chatbot') {
        const lowerMsg = userMessage.toLowerCase().trim();
        
        // Clean description for better natural language flow
        let cleanDesc = desc;
        if (desc === 'Sản phẩm chất lượng cao' || desc === 'sản phẩm chất lượng cao') {
            cleanDesc = 'các dòng sản phẩm chất lượng cao và uy tín';
        }

        // 1. Phone number detection (matches common Vietnamese phone formats or any 9-11 digit strings)
        const phoneRegex = /(0[3|5|7|8|9]+([0-9]{8})\b)|(\+84[3|5|7|8|9]+([0-9]{8})\b)|\b\d{9,11}\b/;
        if (phoneRegex.test(lowerMsg)) {
            const matchedPhone = userMessage.match(phoneRegex)[0];
            return `Dạ shop **${brand}** đã nhận được số điện thoại **${matchedPhone}** của anh/chị rồi ạ! 🥰 Nhân viên tư vấn bên em sẽ liên hệ trực tiếp cho mình qua cuộc gọi/Zalo ngay trong ít phút nữa để gửi hình ảnh, thông tin sản phẩm và tư vấn chốt đơn nhanh nhất nha. Cảm ơn anh/chị rất nhiều ạ! Chúc anh/chị một ngày vui vẻ! ❤️`;
        }

        // 2. Initial simulation trigger
        if (userMessage === 'Tạo công cụ' || lowerMsg === 'bắt đầu' || lowerMsg === 'start') {
            return `Dạ shop **${brand}** xin chào anh/chị ạ! Cảm ơn anh/chị đã quan tâm đến bên em chuyên cung cấp: **${cleanDesc}**.\n\nEm có thể giúp gì cho mình hôm nay ạ? Anh/chị cần tư vấn thông tin sản phẩm hay đang có chương trình khuyến mãi nào cần săn ạ? 🥰`;
        }

        // 3. Price inquiry
        if (lowerMsg.includes('giá') || lowerMsg.includes('bao nhiêu') || lowerMsg.includes('nhiêu') || lowerMsg.includes('tiền') || lowerMsg.includes('chi phí') || lowerMsg.includes('cost')) {
            return `Dạ bên em (${brand}) đang áp dụng chương trình khuyến mãi vô cùng hấp dẫn cho sản phẩm/dịch vụ này ạ! 😍\n\nTùy theo nhu cầu và mô tả của mình về: *${cleanDesc}*, bên em sẽ tư vấn gói tối ưu nhất kèm voucher giảm giá 30% độc quyền chỉ áp dụng hôm nay. Anh/chị cho em xin số điện thoại để nhân viên gửi bảng báo giá chi tiết và áp dụng ưu đãi ngay cho mình nhé!`;
        }

        // 4. Shipping and delivery inquiry
        if (lowerMsg.includes('ship') || lowerMsg.includes('giao hàng') || lowerMsg.includes('vận chuyển') || lowerMsg.includes('cod') || lowerMsg.includes('nhận hàng')) {
            return `Dạ bên em (${brand}) nhận ship COD nhanh toàn quốc nha anh/chị yêu ơi! Mình được kiểm tra hàng thoải mái trước khi thanh toán nên mình hoàn toàn yên tâm ạ. Đặc biệt nếu anh/chị chốt đơn hôm nay sẽ được **miễn phí vận chuyển** hoàn toàn. Không biết mình muốn ship về tỉnh/thành nào để em check thời gian giao nhận cụ thể ạ?`;
        }

        // 5. Product inquiry / Consulting request
        if (lowerMsg.includes('tư vấn') || lowerMsg.includes('sản phẩm') || lowerMsg.includes('dịch vụ') || lowerMsg.includes('có những gì') || lowerMsg.includes('là gì') || lowerMsg.includes('giới thiệu') || lowerMsg.includes('thông tin') || lowerMsg.includes('tìm hiểu') || lowerMsg.includes('chi tiết')) {
            return `Dạ chào anh/chị ạ! Cửa hàng **${brand}** chuyên cung cấp giải pháp/sản phẩm về: **${cleanDesc}**.\n\nSản phẩm bên em cam kết chất lượng chuẩn đầu ra, nguồn gốc rõ ràng và cực kỳ an toàn, hiệu quả khi sử dụng. Anh/chị đang muốn tư vấn cụ thể cho tình trạng/nhu cầu nào hay cần giải đáp thắc mắc gì ạ? Anh/chị cứ chia sẻ hoặc để lại số điện thoại để em hỗ trợ tư vấn nhanh nhất nhé! 🥰`;
        }

        // 6. Greeting
        if (lowerMsg.includes('chào') || lowerMsg.includes('hi') || lowerMsg.includes('hello') || lowerMsg === 'alo' || lowerMsg === 'ê') {
            return `Dạ em chào anh/chị ạ! Chào mừng anh/chị ghé thăm **${brand}** - Chuyên cung cấp: *${cleanDesc}*. Em có thể giúp gì cho mình hôm nay ạ? Anh/chị muốn tìm hiểu về sản phẩm hay đang có chương trình khuyến mãi nào cần săn ạ? 🥰`;
        }

        // 7. General/Other questions (Highly context-aware fallback)
        return `Dạ, về câu hỏi của anh/chị, shop **${brand}** xin chia sẻ thêm thông tin: sản phẩm bên em chuyên về **${cleanDesc}**, cam kết chất lượng tốt nhất và đem lại sự hài lòng tối đa cho khách hàng.\n\nAnh/chị có thể để lại số điện thoại hoặc chia sẻ rõ hơn nhu cầu của mình để em giải đáp chi tiết và nhanh nhất cho mình nha! 🥰`;
    }
}

// Dynamic Template Selection
function selectTemplate(type) {
    state.activeTemplate = type;

    // Update active tab styles
    document.querySelectorAll('.template-card').forEach(card => {
        card.classList.remove('active');
    });
    document.getElementById(`tpl-${type}`).classList.add('active');

    // Update Chatbot Header and Initial Message
    const templateConfig = templates[type];
    document.getElementById('chat-avatar-icon').className = `lucide ${templateConfig.icon}`;
    document.getElementById('chat-title-text').textContent = templateConfig.name;
    document.getElementById('chat-subtitle-text').textContent = 'Chạy thử công cụ của bạn';

    // Reset Chat Messages Container with the first message
    const chatMessages = document.getElementById('chat-messages');
    chatMessages.innerHTML = '';

    state.messages[type].forEach(msg => {
        appendMessage(msg.sender, msg.text);
    });

    // Update Input Placeholder
    document.getElementById('brand-desc').placeholder = templateConfig.placeholder;

    // Trigger Lucide Icons refresh
    if (window.lucide) {
        window.lucide.createIcons();
    }
}

// Append Message to UI
function appendMessage(sender, text) {
    const chatMessages = document.getElementById('chat-messages');
    const msgDiv = document.createElement('div');
    msgDiv.className = `message message-${sender}`;

    // Formatting line breaks and bold tags
    let formattedText = text.replace(/\n/g, '<br>').replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>');
    msgDiv.innerHTML = formattedText;

    chatMessages.appendChild(msgDiv);
    chatMessages.scrollTop = chatMessages.scrollHeight;
}

// Show Typing Indicator
function showTypingIndicator() {
    const chatMessages = document.getElementById('chat-messages');
    const indicator = document.createElement('div');
    indicator.className = 'typing-indicator';
    indicator.id = 'typing-indicator';

    for (let i = 0; i < 3; i++) {
        const dot = document.createElement('div');
        dot.className = 'typing-dot';
        indicator.appendChild(dot);
    }

    chatMessages.appendChild(indicator);
    chatMessages.scrollTop = chatMessages.scrollHeight;
}

// Hide Typing Indicator
function hideTypingIndicator() {
    const indicator = document.getElementById('typing-indicator');
    if (indicator) {
        indicator.remove();
    }
}

// Simulated AI Action Trigger
function runSimulator() {
    const brandNameInput = document.getElementById('brand-name').value.trim();
    const brandDescInput = document.getElementById('brand-desc').value.trim();

    if (!brandNameInput) {
        alert('Vui lòng nhập Tên Thương Hiệu/Dự Án của bạn!');
        document.getElementById('brand-name').focus();
        return;
    }

    // Check trial limit before letting them run simulator
    if (!checkTrialLimit()) return;

    state.brandName = brandNameInput;
    state.brandDesc = brandDescInput || 'Sản phẩm chất lượng cao';

    // Add user trigger message to simulated chat
    appendMessage('user', `Tạo công cụ AI cho: "${state.brandName}" - Mô tả: "${state.brandDesc}"`);

    // Show typing effect
    showTypingIndicator();

    setTimeout(() => {
        hideTypingIndicator();
        const responseText = getSimulatedResponse(state.activeTemplate, state.brandName, state.brandDesc, 'Tạo công cụ');
        appendMessage('ai', responseText);
        incrementTrialCount(); // Increment limit after successful simulated generation
    }, 1500);
}

// Chat input typing message action
function sendUserMessage() {
    const chatInput = document.getElementById('chat-user-input');
    const userText = chatInput.value.trim();
    if (!userText) return;

    // Check trial limit before letting them send messages
    if (!checkTrialLimit()) return;

    // Dynamically update the state with the current input values from the left panel
    const brandNameInput = document.getElementById('brand-name').value.trim();
    const brandDescInput = document.getElementById('brand-desc').value.trim();
    state.brandName = brandNameInput || 'Thương hiệu của bạn';
    state.brandDesc = brandDescInput || 'Sản phẩm chất lượng cao';

    appendMessage('user', userText);
    chatInput.value = '';

    showTypingIndicator();

    setTimeout(() => {
        hideTypingIndicator();
        const responseText = getSimulatedResponse(state.activeTemplate, state.brandName, state.brandDesc, userText);
        appendMessage('ai', responseText);
        incrementTrialCount(); // Increment limit after chat reply generation
    }, 1200);
}

// Trial limit helper functions
function checkTrialLimit() {
    if (state.activeTemplate !== 'content' && state.activeTemplate !== 'tiktok') {
        return true; // No trial limits on chatbot simulation itself
    }
    const maxTrials = 3;
    const currentTrials = parseInt(localStorage.getItem('aitool_trial_count') || '0', 10);
    if (currentTrials >= maxTrials) {
        showTrialLimitAlert();
        return false;
    }
    return true;
}

function incrementTrialCount() {
    if (state.activeTemplate !== 'content' && state.activeTemplate !== 'tiktok') {
        return;
    }
    let currentTrials = parseInt(localStorage.getItem('aitool_trial_count') || '0', 10);
    currentTrials++;
    localStorage.setItem('aitool_trial_count', currentTrials);
}

function showTrialLimitAlert() {
    document.getElementById('trial-limit-modal').classList.add('active');
    if (window.lucide) {
        window.lucide.createIcons();
    }
}

function closeTrialLimitModal() {
    document.getElementById('trial-limit-modal').classList.remove('active');
}

function upgradeToPremium() {
    closeTrialLimitModal();
    openCheckoutModal();
}

// Update payment QR based on dynamic inputs
function generateVietQR() {
    const email = document.getElementById('cust-email').value.trim();
    if (!email) {
        alert('Vui lòng nhập Email để nhận tệp mã nguồn sau thanh toán!');
        document.getElementById('cust-email').focus();
        return false;
    }
    state.email = email;

    // Get Admin payment info (default config or custom input from settings)
    const adminBank = document.getElementById('admin-bank-select')?.value || 'mbbank';
    const adminAccount = document.getElementById('admin-account-number')?.value || '99999999999';
    const adminName = encodeURIComponent(document.getElementById('admin-account-name')?.value || 'NGUYEN VAN A');

    // Construct transaction details
    const price = 50000; // 50,000 VND (~$2)
    const addInfo = encodeURIComponent(`AITOOL ${email.replace(/[@.]/g, '_')}`);

    // Build VietQR QuickLink image URL
    // Format: https://img.vietqr.io/image/<BANK_ID>-<ACCOUNT_NO>-qr_only.png?amount=<AMOUNT>&addInfo=<ADD_INFO>&accountName=<ACCOUNT_NAME>
    const qrUrl = `https://img.vietqr.io/image/${adminBank}-${adminAccount}-qr_only.png?amount=${price}&addInfo=${addInfo}&accountName=${adminName}`;

    // Set QR code image src in modal
    document.getElementById('vietqr-image').src = qrUrl;
    document.getElementById('payment-desc-text').textContent = `AITOOL ${email.replace(/[@.]/g, '_')}`;

    return true;
}

// Open Checkout Modal
function openCheckoutModal() {
    const brandNameInput = document.getElementById('brand-name').value.trim();
    if (!brandNameInput) {
        alert('Vui lòng nhập Tên Thương Hiệu/Dự Án ở trình tạo trước để chúng tôi cấu hình mã nguồn cho bạn!');
        document.getElementById('brand-name').focus();
        return;
    }
    state.brandName = brandNameInput;
    state.brandDesc = document.getElementById('brand-desc').value.trim();

    // Trigger QR generation first, if failed, don't open modal
    if (!generateVietQR()) return;

    // Show modal and overlay
    document.getElementById('checkout-modal').classList.add('active');
    document.getElementById('payment-form-step').style.display = 'flex';
    document.getElementById('success-step').classList.remove('active');
}

// Close Checkout Modal
function closeCheckoutModal() {
    document.getElementById('checkout-modal').classList.remove('active');
}

// Copy to clipboard utility
function copyToClipboard(textId) {
    const text = document.getElementById(textId).textContent || document.getElementById(textId).innerText;
    navigator.clipboard.writeText(text).then(() => {
        alert('Đã sao chép vào bộ nhớ tạm!');
    }).catch(err => {
        console.error('Lỗi khi sao chép: ', err);
    });
}

// Dynamic Custom HTML code generation and download
function generateCustomHTML() {
    const brand = state.brandName || 'My Brand';
    const desc = state.brandDesc || 'AI Assistant';
    const templateName = templates[state.activeTemplate].name;
    const systemPrompt = templates[state.activeTemplate].generatePrompt(brand, desc);

    // Custom colors matching the selected branding color
    const brandColor = state.selectedColor;

    // The fully functional standalone delivery HTML page code
    const htmlCode = `<!DOCTYPE html>
<html lang="vi">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>${brand} - ${templateName}</title>
    <style>
        :root {
            --primary-color: ${brandColor};
            --bg-dark: #0f0f1b;
            --bg-card: #18182c;
            --text-light: #f8fafc;
            --text-gray: #94a3b8;
            --border-color: rgba(255, 255, 255, 0.08);
        }
        * { box-sizing: border-box; margin: 0; padding: 0; font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif; }
        body { background-color: var(--bg-dark); color: var(--text-light); display: flex; justify-content: center; align-items: center; min-height: 100vh; padding: 20px; }
        .chat-container { width: 100%; max-width: 600px; background: var(--bg-card); border-radius: 20px; border: 1px solid var(--border-color); overflow: hidden; box-shadow: 0 10px 30px rgba(0,0,0,0.5); display: flex; flex-direction: column; height: 600px; }
        .chat-header { padding: 20px; background: rgba(255,255,255,0.02); border-bottom: 1px solid var(--border-color); display: flex; align-items: center; gap: 12px; }
        .status-dot { width: 10px; height: 10px; border-radius: 50%; background: #10b981; box-shadow: 0 0 10px #10b981; }
        .chat-title { font-weight: 700; font-size: 1.2rem; }
        .chat-messages { flex: 1; overflow-y: auto; padding: 20px; display: flex; flex-direction: column; gap: 15px; }
        .message { max-width: 80%; padding: 12px 18px; border-radius: 16px; font-size: 0.95rem; line-height: 1.5; word-wrap: break-word; }
        .message-ai { background: rgba(255,255,255,0.05); align-self: flex-start; border-top-left-radius: 4px; border: 1px solid var(--border-color); }
        .message-user { background: var(--primary-color); align-self: flex-end; border-top-right-radius: 4px; color: #fff; }
        .input-area { padding: 15px 20px; border-top: 1px solid var(--border-color); background: rgba(255,255,255,0.01); display: flex; gap: 10px; }
        input { flex: 1; background: rgba(0,0,0,0.3); border: 1px solid var(--border-color); border-radius: 10px; padding: 12px 15px; color: #fff; font-size: 0.95rem; outline: none; transition: 0.3s; }
        input:focus { border-color: var(--primary-color); }
        button { background: var(--primary-color); border: none; border-radius: 10px; color: white; padding: 0 20px; font-weight: 600; cursor: pointer; transition: 0.3s; }
        button:hover { filter: brightness(1.2); }
        .api-settings { padding: 10px 20px; font-size: 0.8rem; text-align: center; border-bottom: 1px solid var(--border-color); color: var(--text-gray); cursor: pointer; background: rgba(0,0,0,0.2); }
        .typing-indicator { display: flex; gap: 4px; padding: 10px; align-self: flex-start; background: rgba(255,255,255,0.03); border-radius: 12px; }
        .dot { width: 6px; height: 6px; background-color: var(--text-gray); border-radius: 50%; animation: pulse 1.2s infinite ease-in-out; }
        .dot:nth-child(2) { animation-delay: 0.2s; }
        .dot:nth-child(3) { animation-delay: 0.4s; }
        @keyframes pulse { 0%, 100% { transform: translateY(0); opacity: 0.3; } 50% { transform: translateY(-4px); opacity: 1; } }
    </style>
</head>
<body>
    <div class="chat-container">
        <div id="settings-bar" class="api-settings" onclick="setupAPIKey()">🔧 Nhấp vào đây để cấu hình API Key và cấu hình AI</div>
        <div class="chat-header">
            <div class="status-dot"></div>
            <div>
                <div class="chat-title">${brand} AI Bot</div>
                <div style="font-size: 0.8rem; color: var(--text-gray);">${templateName}</div>
            </div>
        </div>
        <div class="chat-messages" id="messages-box">
            <div class="message message-ai">Xin chào! Tôi là AI tùy biến của thương hiệu <strong>${brand}</strong>. Tôi đã sẵn sàng hỗ trợ bạn theo nghiệp vụ: <em>${desc}</em>. Hãy trò chuyện với tôi!</div>
        </div>
        <div class="input-area">
            <input type="text" id="input-msg" placeholder="Nhập câu hỏi của bạn..." onkeypress="handleKeyPress(event)">
            <button onclick="sendMessage()">Gửi</button>
        </div>
    </div>

    <script>
        let apiKey = localStorage.getItem('aitool_gemini_key') || '';
        const systemInstruction = \`${systemPrompt}\`;

        function setupAPIKey() {
            const key = prompt('Nhập Gemini API Key của bạn (miễn phí từ Google AI Studio):', apiKey);
            if (key !== null) {
                apiKey = key.trim();
                localStorage.setItem('aitool_gemini_key', apiKey);
                alert(apiKey ? 'Đã lưu API Key thành công!' : 'Đã xóa API Key.');
            }
        }

        function handleKeyPress(e) {
            if (e.key === 'Enter') sendMessage();
        }

        async function sendMessage() {
            const input = document.getElementById('input-msg');
            const query = input.value.trim();
            if (!query) return;

            appendMsg('user', query);
            input.value = '';

            if (!apiKey) {
                appendMsg('ai', '⚠️ Vui lòng cấu hình API Key trước bằng cách nhấp vào thanh cấu hình màu xám ở phía trên cùng để chạy thực tế.');
                return;
            }

            const loader = showLoader();

            try {
                // Connect directly to free Google Gemini API
                const url = 'https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=' + apiKey;
                const response = await fetch(url, {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({
                        contents: [
                            { role: 'user', parts: [{ text: systemInstruction + "\\n\\nKhách hàng hỏi: " + query }] }
                        ]
                    })
                });

                const data = await response.json();
                loader.remove();

                if (data.candidates && data.candidates[0].content.parts[0].text) {
                    const aiText = data.candidates[0].content.parts[0].text;
                    appendMsg('ai', aiText);
                } else {
                    appendMsg('ai', 'Lỗi phản hồi từ AI. Vui lòng kiểm tra lại tính hợp lệ của API Key.');
                }
            } catch (error) {
                if (loader) loader.remove();
                appendMsg('ai', 'Đã xảy ra lỗi kết nối: ' + error.message);
            }
        }

        function appendMsg(sender, text) {
            const box = document.getElementById('messages-box');
            const div = document.createElement('div');
            div.className = 'message message-' + sender;
            div.innerHTML = text.replace(/\\n/g, '<br>').replace(/\\*\\*(.*?)\\*\\*/g, '<strong>$1</strong>');
            box.appendChild(div);
            box.scrollTop = box.scrollHeight;
        }

        function showLoader() {
            const box = document.getElementById('messages-box');
            const div = document.createElement('div');
            div.className = 'typing-indicator';
            div.id = 'loader';
            for (let i = 0; i < 3; i++) {
                const dot = document.createElement('div');
                dot.className = 'dot';
                div.appendChild(dot);
            }
            box.appendChild(div);
            box.scrollTop = box.scrollHeight;
            return div;
        }
    </script>
</body>
</html>`;

    // Download compiled code as a localized HTML file
    const element = document.createElement('a');
    const file = new Blob([htmlCode], { type: 'text/html;charset=utf-8' });
    element.href = URL.createObjectURL(file);
    element.download = `cong_cu_ai_${brand.replace(/\s+/g, '_').toLowerCase()}.html`;
    document.body.appendChild(element);
    element.click();
    document.body.removeChild(element);
}

// Payment complete event simulator
function confirmPayment() {
    // Hide payment QR section and show download success state inside modal
    document.getElementById('payment-form-step').style.display = 'none';
    document.getElementById('success-step').classList.add('active');

    // Add custom dynamic title for tool handover
    document.getElementById('ready-brand-name').textContent = state.brandName;

    // Generate and download automatically the custom HTML file
    generateCustomHTML();
}

// Setup Admin Settings defaults on load
function updateAdminSettings() {
    const customBank = document.getElementById('admin-bank-select').value;
    const customAccount = document.getElementById('admin-account-number').value.trim();
    const customName = document.getElementById('admin-account-name').value.trim();
    const customPin = document.getElementById('admin-pin').value.trim();

    if (!customPin) {
        alert('Mã PIN Admin không được để trống!');
        return;
    }

    // Update local config
    localStorage.setItem('admin_bank', customBank);
    localStorage.setItem('admin_account', customAccount);
    localStorage.setItem('admin_name', customName);
    localStorage.setItem('admin_pin', customPin);

    alert('Đã cập nhật cấu hình tài khoản nhận tiền và mã PIN!');
}

// Load Admin Settings
function loadAdminSettings() {
    const savedBank = localStorage.getItem('admin_bank') || 'mbbank';
    const savedAccount = localStorage.getItem('admin_account') || '0969181728';
    const savedName = localStorage.getItem('admin_name') || 'NGUYEN CHI TAN';
    const savedPin = localStorage.getItem('admin_pin') || '9999';

    document.getElementById('admin-bank-select').value = savedBank;
    document.getElementById('admin-account-number').value = savedAccount;
    document.getElementById('admin-account-name').value = savedName;
    document.getElementById('admin-pin').value = savedPin;
}

// Switch tabs inside Admin Panel
function switchAdminTab(tabName) {
    // Deactivate all nav items and panes
    document.querySelectorAll('.admin-nav-item').forEach(btn => {
        btn.classList.remove('active');
    });
    document.querySelectorAll('.admin-tab-pane').forEach(pane => {
        pane.classList.remove('active');
    });

    // Activate clicked tab
    document.querySelector(`[onclick="switchAdminTab('${tabName}')"]`).classList.add('active');
    document.getElementById(`admin-tab-${tabName}`).classList.add('active');
}

// Global Toggle for Admin Mode
function toggleAdminMode() {
    const adminSec = document.getElementById('admin-guide-section');
    const toggleBtn = document.getElementById('admin-mode-toggle-btn');

    if (adminSec.classList.contains('active')) {
        adminSec.classList.remove('active');
        if (toggleBtn) toggleBtn.textContent = '🛠️ Bật Chế Độ Admin';
    } else {
        adminSec.classList.add('active');
        if (toggleBtn) toggleBtn.textContent = '👁️ Tắt Chế Độ Admin';
        // Scroll into Admin Panel
        adminSec.scrollIntoView({ behavior: 'smooth' });
    }
}

// Prompt for Admin PIN and authenticate
function promptAdminPIN() {
    const savedPin = localStorage.getItem('admin_pin') || '9999';
    const inputPin = prompt('Nhập mã PIN Admin để tiếp tục:');
    
    if (inputPin === null) return; // User cancelled
    
    if (inputPin.trim() === savedPin) {
        authenticateAdmin();
        alert('Đăng nhập Admin thành công!');
    } else {
        alert('Mã PIN không chính xác!');
    }
}

// Authenticate Admin and show buttons
function authenticateAdmin() {
    localStorage.setItem('admin_authenticated', 'true');
    
    const adminBtn = document.getElementById('admin-mode-toggle-btn');
    const logoutBtn = document.getElementById('admin-logout-btn');
    const adminSec = document.getElementById('admin-guide-section');
    
    if (adminBtn) adminBtn.style.display = 'inline-flex';
    if (logoutBtn) logoutBtn.style.display = 'inline-flex';
    
    // Automatically open Admin guide
    if (adminSec) {
        adminSec.classList.add('active');
        adminSec.scrollIntoView({ behavior: 'smooth' });
        if (adminBtn) adminBtn.textContent = '👁️ Tắt Chế Độ Admin';
    }
}

// Logout Admin and hide buttons
function logoutAdmin() {
    localStorage.removeItem('admin_authenticated');
    
    const adminBtn = document.getElementById('admin-mode-toggle-btn');
    const logoutBtn = document.getElementById('admin-logout-btn');
    const adminSec = document.getElementById('admin-guide-section');
    
    if (adminBtn) {
        adminBtn.style.display = 'none';
        adminBtn.textContent = '🛠️ Bật Chế Độ Admin';
    }
    if (logoutBtn) logoutBtn.style.display = 'none';
    
    if (adminSec) {
        adminSec.classList.remove('active');
    }
    
    alert('Đã khóa và ẩn chế độ Admin an toàn!');
}

// Load configurations on window start
window.onload = function () {
    // Select default tab template
    selectTemplate('content');

    // Load admin banking configs
    loadAdminSettings();

    // Setup color pickers if user selects custom theme colors
    const colorPicker = document.getElementById('brand-color');
    if (colorPicker) {
        colorPicker.addEventListener('input', (e) => {
            state.selectedColor = e.target.value;
            // Update glow variables dynamically in CSS
            document.documentElement.style.setProperty('--accent-primary', e.target.value);
            document.documentElement.style.setProperty('--glow-violet', `0 0 20px ${e.target.value}5a`);
        });
    }

    // Setup chat Enter key listener
    document.getElementById('chat-user-input').addEventListener('keypress', function (e) {
        if (e.key === 'Enter') {
            sendUserMessage();
        }
    });

    const savedPin = localStorage.getItem('admin_pin') || '9999';
    const urlParams = new URLSearchParams(window.location.search);
    
    // 1. Check if user is already authenticated in this browser
    const isAuthed = localStorage.getItem('admin_authenticated') === 'true';
    
    // 2. Check if URL contains secret keys (e.g. ?key=9999 or ?admin=9999)
    const hasSecretUrlKey = urlParams.get('key') === savedPin || 
                             urlParams.get('admin') === savedPin || 
                             urlParams.get('mode') === 'admin' && urlParams.get('key') === savedPin;
                             
    // 3. Or check if they pass generic params which triggers prompt
    const triggerPromptByUrl = urlParams.has('admin_login') || urlParams.get('admin') === 'true' || urlParams.get('mode') === 'admin';

    if (isAuthed || hasSecretUrlKey) {
        authenticateAdmin();
    } else if (triggerPromptByUrl) {
        promptAdminPIN();
    }

    // Secret gesture: Click 5 times or double click on the logo to prompt for PIN
    const logoEl = document.querySelector('.logo');
    if (logoEl) {
        let clickCount = 0;
        let clickTimeout;
        
        logoEl.addEventListener('click', function() {
            clickCount++;
            clearTimeout(clickTimeout);
            if (clickCount >= 5) {
                clickCount = 0;
                promptAdminPIN();
            } else {
                clickTimeout = setTimeout(() => {
                    clickCount = 0;
                }, 1000);
            }
        });
        
        logoEl.addEventListener('dblclick', function() {
            promptAdminPIN();
        });
    }

    // Keyboard shortcut: Ctrl + Alt + A to prompt for PIN
    document.addEventListener('keydown', function(e) {
        if (e.ctrlKey && e.altKey && (e.key === 'a' || e.key === 'A')) {
            e.preventDefault();
            promptAdminPIN();
        }
    });
};

