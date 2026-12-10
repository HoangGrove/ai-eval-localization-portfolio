# Sample 1: Side-by-Side LLM Evaluation & Rubric Rationale (EN–VI)

**Domain:** Financial / Consumer Advice (Vietnamese Localization & Tone Accuracy)  
**Task Type:** Side-by-Side Comparison, Multi-Criteria Rubric Scoring & English Rationale  

---

## 1. User Prompt (Vietnamese)
> "Mình mới đi làm lương 12 triệu/tháng ở TP.HCM, chưa có khoản tiết kiệm nào. Hãy gợi ý cách chia tiền hợp lý theo quy tắc 50/30/20 và nhắc mình 2 rủi ro cần tránh khi mới tập quản lý tài chính. Trả lời ngắn gọn dưới 200 từ, giọng thân thiện như bạn bè."

---

## 2. Model Outputs

### Model A
> Với mức lương 12 triệu/tháng tại TP.HCM, bạn có thể áp dụng quy tắc 50/30/20 như sau:
> - **50% Nhu cầu thiết yếu (6 triệu):** Tiền trọ, ăn uống, đi lại, hóa đơn cơ bản.
> - **30% Mong muốn cá nhân (3,6 triệu):** Cà phê, mua sắm, giải trí.
> - **20% Tiết kiệm & Dự phòng (2,4 triệu):** Tích lũy quỹ khẩn cấp trước khi đầu tư.
> 
> **2 rủi ro cần tránh:**
> 1. **Chi tiêu bốc đồng theo cảm xúc** khi mới nhận lương khiến cuối tháng hụt tiền.
> 2. **Vay tiêu dùng hoặc quẹt thẻ tín dụng quá tay** cho các khoản không thiết yếu.
> 
> Bạn cứ bắt đầu trích 2,4 triệu ngay ngày nhận lương để tạo thói quen nhé!

### Model B
> Kính chào quý khách. Dựa trên thu nhập 12.000.000 VNĐ/tháng của quý khách tại Thành phố Hồ Chí Minh, phương án phân bổ ngân sách tối ưu theo mô hình 50/30/20 được đề xuất như sau:
> 1. Chi phí thiết yếu (50%): 6.000.000 VNĐ.
> 2. Chi phí linh hoạt (30%): 3.600.000 VNĐ.
> 3. Tích lũy tài chính (20%): 2.400.000 VNĐ.
> 
> Về các rủi ro tài chính tiềm ẩn, quý khách cần lưu ý tránh việc không lập kế hoạch chi tiêu định kỳ, đồng thời hạn chế tham gia các kênh đầu tư rủi ro cao khi chưa có kiến thức chuyên sâu. Chúc quý khách thành công trong việc quản trị tài chính cá nhân.

---

## 3. Rubric Evaluation Matrix

| Criterion | Model A | Model B | Notes |
| :--- | :---: | :---: | :--- |
| **Instruction Following (Constraints)** | **Pass (5/5)** | **Pass (5/5)** | Both accurately compute 6M / 3.6M / 2.4M, include 2 risks, and stay under 200 words (~145 vs ~140 words). |
| **Tone & Register Match** | **Pass (5/5)** | **Fail (2/5)** | Prompt requested a friendly peer tone (*"như bạn bè"*). Model A uses natural *"mình/bạn"*; Model B uses overly stiff corporate *"Kính chào quý khách"*. |
| **Vietnamese Nativeness & Localization** | **Pass (5/5)** | **Partial (3/5)** | Model A uses realistic HCMC context (*tiền trọ, quẹt thẻ*). Model B sounds like translated boilerplate (*quản trị tài chính cá nhân*). |
| **Actionability & Clarity** | **Pass (5/5)** | **Partial (3/5)** | Model A gives concrete tips (automating savings on payday); Model B gives generic advice. |

---

## 4. Analytical Rationale (English)
**Verdict:** **Model A is significantly better than Model B.**

Both models follow all explicit structural and numerical constraints: they accurately calculate the 50/30/20 split (6M, 3.6M, and 2.4M VND), list two relevant financial risks, and stay well below the 200-word limit. 

However, **Model A** fully satisfies the negative/stylistic constraint requiring a friendly, peer-to-peer Vietnamese tone (*"bạn cứ bắt đầu..."*), while grounding examples in realistic Ho Chi Minh City living expenses (*tiền trọ*, *quẹt thẻ tín dụng*). Conversely, **Model B** fails the register requirement by adopting an overly formal customer-service persona (*"Kính chào quý khách"*), resulting in stiff, translationese phrasing that feels unnatural for the target audience.
