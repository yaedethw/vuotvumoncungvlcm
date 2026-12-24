// Đề TSA Tư duy Khoa học VLCMA020 (đề Khoa học số 31; 8 ngữ liệu x 5 câu, sáng tác mới)
(window.allExamsData = window.allExamsData || {})["tsa_khoahoc_31"] = [
 {
  "id": 31201,
  "type": "multiple_choice",
  "content": "<div class='reading-passage'><b>Đọc văn bản sau và trả lời các câu hỏi từ 1 đến 5:</b><br>Trên cao nguyên Karoo khô và vắng ở Nam Phi, kính viễn vọng vô tuyến MeerKAT gồm 64 đĩa thu, mỗi đĩa đường kính 13,5 m, trải trên vùng có khoảng cách lớn nhất giữa hai đĩa (đường cơ sở) khoảng 8 km. MeerKAT là tiền thân của SKA-Mid — phần tần số trung của Square Kilometre Array (SKA): 133 đĩa mới đường kính 15 m sẽ được bổ sung, nâng tổng số lên 197 đĩa với đường cơ sở dài nhất khoảng 150 km, quan sát từ 350 MHz đến 15,4 GHz. Vùng Karoo được chọn vì rất ít nhiễu sóng vô tuyến do con người tạo ra, thứ có thể át tín hiệu vũ trụ cực yếu.<br><img src='file/vlcma-kh31-01-meerkat.jpg' alt='Ảnh chụp các đĩa thu của kính viễn vọng vô tuyến MeerKAT trên cao nguyên Karoo, Nam Phi' style='width:100%;max-width:640px;height:auto;display:block;margin:12px auto 6px'><div style='text-align:center'><i>Hình 1. Một phần mảng đĩa thu của MeerKAT trên cao nguyên Karoo (Nam Phi); các đĩa phối hợp với nhau như một kính giao thoa duy nhất.</i><br><span style='font-size:13px;color:#64748b'>Ảnh: Square Kilometre Array Organisation (SKAO) / South African Radio Astronomy Observatory (SARAO) / Wikimedia Commons — CC BY 3.0.</span></div><br>MeerKAT và SKA hoạt động theo nguyên lí giao thoa: tín hiệu từ cùng một nguồn trên bầu trời tới các đĩa ở thời điểm hơi khác nhau, được số hóa, đồng bộ thời gian rất chính xác rồi đưa vào bộ tương quan (correlator) để kết hợp từng cặp đĩa. Độ phân giải góc của mảng xấp xỉ θ ≈ 1,22λ/B, trong đó λ là bước sóng quan sát và B là đường cơ sở dài nhất; đường cơ sở càng dài, ảnh càng sắc nét. Trong khi đó tổng diện tích thu của mọi đĩa quyết định độ nhạy, tức khả năng phát hiện nguồn yếu. Một vạch phổ quan trọng là bức xạ 21 cm của hiđrô trung hòa, tần số nghỉ khoảng 1.420 MHz; với các thiên hà ở xa, sự giãn nở của vũ trụ làm bước sóng này bị dịch về phía đỏ. Bước sóng và tần số liên hệ qua λ = c/f với c = 3,0×10<sup>8</sup> m/s.<br><br>Kết hợp độ nhạy và độ phân giải, MeerKAT đã lập bản đồ khí hiđrô trong các thiên hà, theo dõi sao xung (pulsar) quay nhanh và phát hiện các chớp vô tuyến thoáng qua. SKA-Mid với đường cơ sở 150 km sẽ cho ảnh sắc nét hơn nhiều, còn SKA-Low ở Australia dùng hàng trăm nghìn ăng-ten đơn giản để thu sóng tần số thấp từ vũ trụ sơ khai. Thách thức lớn là dữ liệu: tín hiệu từ hàng trăm đĩa phải được truyền qua sợi quang, hiệu chuẩn pha và loại bỏ nhiễu vô tuyến từ máy bay, điện thoại hay vệ tinh trước khi tạo ảnh. Vì vậy, một kính vô tuyến hiện đại là sự kết hợp của ăng-ten, đồng hồ nguyên tử, mạng truyền dữ liệu và siêu máy tính.<br>(Nguồn tham khảo: SARAO, giới thiệu MeerKAT; SKA Observatory, giới thiệu SKA-Mid; Jonas và MeerKAT Team, Proceedings of the IEEE, 2016.)</div>Vì sao các nhà thiên văn dùng nhiều đĩa thu đặt cách xa nhau thay vì chỉ một đĩa đơn cùng kích thước?",
  "options": [
   "A. Để mỗi đĩa quan sát một bầu trời hoàn toàn khác nhau",
   "B. Tổng diện tích thu tăng độ nhạy, còn đường cơ sở dài giữa các đĩa tăng độ phân giải góc",
   "C. Để sóng vô tuyến được khuếch đại bởi khoảng cách giữa các đĩa",
   "D. Để tránh phải đồng bộ thời gian tín hiệu"
  ],
  "correctAnswer": "B",
  "explanation": "[M1] Giao thoa kế kết hợp nhiều đĩa: diện tích thu tổng cộng quyết định độ nhạy, đường cơ sở dài nhất quyết định độ phân giải góc θ ≈ 1,22λ/B."
 },
 {
  "id": 31202,
  "type": "multiple_choice",
  "content": "Bộ tương quan của MeerKAT kết hợp tín hiệu theo từng cặp đĩa. Với 64 đĩa, số cặp đĩa khác nhau là",
  "options": [
   "A. 2.016 cặp",
   "B. 1.024 cặp",
   "C. 4.032 cặp",
   "D. 4.096 cặp"
  ],
  "correctAnswer": "A",
  "explanation": "[M2] Số cặp không thứ tự của 64 đĩa là C(64,2) = 64×63/2 = 2.016 cặp; mỗi cặp cho một đường cơ sở đo thành phần Fourier của ảnh bầu trời."
 },
 {
  "id": 31203,
  "type": "fill_blank",
  "content": "Một quan sát của SKA-Mid ở tần số 5,56 GHz có bước sóng bằng bao nhiêu xăngtimét? Lấy c = 3,0×10<sup>8</sup> m/s. (Chỉ ghi số, làm tròn một chữ số thập phân, dùng dấu phẩy)",
  "options": [],
  "correctAnswer": "5,4",
  "explanation": "[M3] λ = c/f = 3,0×10<sup>8</sup> / 5,56×10<sup>9</sup> ≈ 0,054 m = 5,4 cm, nằm trong dải 350 MHz–15,4 GHz của SKA-Mid."
 },
 {
  "id": 31204,
  "type": "true_false",
  "content": "Xét các mệnh đề sau về MeerKAT và SKA:",
  "options": [],
  "propositions": [
   "64 đĩa của MeerKAT sẽ được tích hợp vào SKA-Mid.",
   "Một đĩa đơn 13,5 m cho độ phân giải góc tốt hơn mảng có đường cơ sở 8 km ở cùng bước sóng.",
   "Bức xạ 21 cm của hiđrô từ thiên hà xa bị dịch về bước sóng dài hơn do vũ trụ giãn nở.",
   "Sóng vô tuyến bị bụi giữa các sao chặn lại mạnh hơn ánh sáng nhìn thấy nên không quan sát được vùng trung tâm Ngân Hà."
  ],
  "correctAnswer": {
   "0": "true",
   "1": "false",
   "2": "true",
   "3": "false"
  },
  "explanation": "[M2] a) Đúng. b) Sai, độ phân giải do đường cơ sở quyết định. c) Đúng, đó là dịch chuyển đỏ. d) Sai, sóng vô tuyến xuyên qua bụi tốt hơn ánh sáng nhìn thấy."
 },
 {
  "id": 31205,
  "type": "multiple_select",
  "content": "MeerKAT và SKA-Mid có thể thực hiện những nghiên cứu nào sau đây?",
  "options": [
   "A. Lập bản đồ khí hiđrô trung hòa trong các thiên hà qua vạch 21 cm",
   "B. Theo dõi sao xung và các chớp vô tuyến thoáng qua",
   "C. Tạo ảnh sắc nét các nguồn vô tuyến nhờ đường cơ sở dài",
   "D. Chụp bề mặt một ngoại hành tinh ở độ phân giải mét"
  ],
  "correctAnswer": [
   "A",
   "B",
   "C"
  ],
  "explanation": "[M1] Khí hiđrô, sao xung và hiện tượng thoáng qua là các mục tiêu chính của thiên văn vô tuyến. Độ phân giải của mảng vẫn ở thang giây cung, không chụp được bề mặt ngoại hành tinh ở độ phân giải mét."
 },
 {
  "id": 31206,
  "type": "multiple_choice",
  "content": "<div class='reading-passage'><b>Đọc văn bản sau và trả lời các câu hỏi từ 6 đến 10:</b><br>Bệnh hồng cầu hình liềm do một đột biến điểm trong gen HBB: axit amin thứ sáu của chuỗi beta-globin bị thay thế, tạo hemoglobin S. Khi mất oxy, hemoglobin S kết tụ thành sợi dài, kéo hồng cầu thành hình lưỡi liềm cứng, dễ vỡ và làm tắc các mạch máu nhỏ, gây những cơn đau dữ dội gọi là cơn tắc mạch. Tháng 12/2023, Cơ quan Quản lí Thực phẩm và Dược phẩm Hoa Kỳ (FDA) phê duyệt Casgevy — liệu pháp đầu tiên dùng công nghệ chỉnh sửa gen CRISPR/Cas9 — cho bệnh nhân từ 12 tuổi mắc bệnh này với các cơn tắc mạch tái diễn.<br><img src='file/vlcma-kh31-02-sickle.jpg' alt='Ảnh hiển vi hồng cầu hình liềm lẫn với hồng cầu bình thường' style='width:100%;max-width:640px;height:auto;display:block;margin:12px auto 6px'><div style='text-align:center'><i>Hình 1. Hồng cầu hình liềm (dài, cong như lưỡi liềm) lẫn với hồng cầu tròn bình thường dưới kính hiển vi.</i><br><span style='font-size:13px;color:#64748b'>Ảnh: Dr Graham Beards / Wikimedia Commons — CC BY-SA 3.0.</span></div><br>Casgevy không sửa trực tiếp gen HBB bị lỗi. Bác sĩ lấy tế bào gốc tạo máu của chính bệnh nhân ra ngoài cơ thể, dùng CRISPR/Cas9 cắt vào vùng tăng cường (enhancer) của gen BCL11A — gen vốn tắt việc sản xuất hemoglobin bào thai (HbF) sau khi trẻ ra đời. Khi công tắc này bị vô hiệu, tế bào gốc đã chỉnh sửa khi được truyền trở lại sẽ tạo hồng cầu giàu HbF; HbF không kết tụ như hemoglobin S nên bù đắp được khiếm khuyết. Trước khi truyền lại, bệnh nhân phải hóa trị điều kiện để dọn chỗ trong tủy xương cho tế bào mới, và đây là giai đoạn nhiều tác dụng phụ nhất của liệu trình.<br><br>Trong thử nghiệm mà FDA dựa vào để phê duyệt, 44 bệnh nhân được điều trị; trong 31 người theo dõi đủ lâu để đánh giá, 29 người (93,5%) không có cơn tắc mạch nặng nào trong ít nhất 12 tháng liên tiếp, và toàn bộ số bệnh nhân đánh giá được đều không phải nhập viện vì cơn tắc mạch trong 12 tháng. Tuy vậy liệu pháp rất đắt, đòi hỏi trung tâm chuyên sâu và theo dõi dài hạn vì nguy cơ chỉnh sửa ngoài mục tiêu (off-target) hay ung thư máu thứ phát do hóa trị điều kiện chưa thể loại trừ hoàn toàn. Việc chỉnh sửa tế bào ngoài cơ thể cho phép kiểm tra sản phẩm trước khi truyền lại, nhưng cũng khiến quy trình phức tạp hơn nhiều so với một viên thuốc.<br><svg viewBox=\"0 0 640 430\" width=\"640\" height=\"430\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Arial, Helvetica, sans-serif\" role=\"img\" style=\"width:100%;max-width:640px;height:auto;display:block;margin:12px auto 6px\"><title>Kết quả thử nghiệm Casgevy</title><rect x=\"93\" y=\"24\" width=\"22\" height=\"14\" fill=\"#0f5e63\" stroke=\"#111111\" stroke-width=\"1\"/><text x=\"123\" y=\"36\" font-size=\"14.5\" fill=\"#111111\">Kết quả chính</text><rect x=\"257.6\" y=\"24\" width=\"22\" height=\"14\" fill=\"#57b8ad\" stroke=\"#111111\" stroke-width=\"1\"/><text x=\"287.6\" y=\"36\" font-size=\"14.5\" fill=\"#111111\">Kết quả phụ</text><path d=\"M98 348.0 H612\" stroke=\"#d9e6e1\" stroke-width=\"1\"/><text x=\"88\" y=\"353.0\" font-size=\"14\" fill=\"#51635f\" text-anchor=\"end\">0</text><path d=\"M98 275.5 H612\" stroke=\"#d9e6e1\" stroke-width=\"1\"/><text x=\"88\" y=\"280.5\" font-size=\"14\" fill=\"#51635f\" text-anchor=\"end\">25</text><path d=\"M98 203.0 H612\" stroke=\"#d9e6e1\" stroke-width=\"1\"/><text x=\"88\" y=\"208.0\" font-size=\"14\" fill=\"#51635f\" text-anchor=\"end\">50</text><path d=\"M98 130.5 H612\" stroke=\"#d9e6e1\" stroke-width=\"1\"/><text x=\"88\" y=\"135.5\" font-size=\"14\" fill=\"#51635f\" text-anchor=\"end\">75</text><path d=\"M98 58.0 H612\" stroke=\"#d9e6e1\" stroke-width=\"1\"/><text x=\"88\" y=\"63.0\" font-size=\"14\" fill=\"#51635f\" text-anchor=\"end\">100</text><path d=\"M98 58 V348 H612\" fill=\"none\" stroke=\"#111111\" stroke-width=\"1.6\"/><text x=\"26\" y=\"207\" font-size=\"15.5\" font-weight=\"bold\" fill=\"#111111\" text-anchor=\"middle\" transform=\"rotate(-90 26 207)\">Tỉ lệ bệnh nhân (%)</text><rect x=\"181.9\" y=\"76.8\" width=\"89.1\" height=\"271.2\" fill=\"#0f5e63\" stroke=\"#111111\" stroke-width=\"1.2\"/><text x=\"226.5\" y=\"67.8\" font-size=\"16.5\" font-weight=\"bold\" fill=\"#111111\" text-anchor=\"middle\">93,5%</text><text x=\"226.5\" y=\"372\" font-size=\"14.5\" fill=\"#111111\" text-anchor=\"middle\">Không cơn tắc mạch</text><text x=\"226.5\" y=\"392\" font-size=\"14.5\" fill=\"#111111\" text-anchor=\"middle\">nặng ≥12 tháng</text><rect x=\"438.9\" y=\"58.0\" width=\"89.1\" height=\"290.0\" fill=\"#57b8ad\" stroke=\"#111111\" stroke-width=\"1.2\"/><text x=\"483.5\" y=\"49.0\" font-size=\"16.5\" font-weight=\"bold\" fill=\"#111111\" text-anchor=\"middle\">100%</text><text x=\"483.5\" y=\"372\" font-size=\"14.5\" fill=\"#111111\" text-anchor=\"middle\">Không nhập viện vì</text><text x=\"483.5\" y=\"392\" font-size=\"14.5\" fill=\"#111111\" text-anchor=\"middle\">cơn tắc mạch ≥12 tháng</text></svg><div style='text-align:center'><i>Hình 2. Kết quả thử nghiệm Casgevy theo hồ sơ phê duyệt của FDA năm 2023: tỉ lệ bệnh nhân không có cơn tắc mạch nặng và không nhập viện vì cơn tắc mạch trong ít nhất 12 tháng liên tiếp.</i></div><br>(Nguồn tham khảo: FDA, thông cáo phê duyệt Casgevy, 8/12/2023; Frangoul và cộng sự, New England Journal of Medicine, 2024.)</div>Casgevy chữa bệnh hồng cầu hình liềm bằng cơ chế nào?",
  "options": [
   "A. Sửa trực tiếp đột biến trong gen HBB ở mọi tế bào cơ thể",
   "B. Vô hiệu vùng tăng cường của BCL11A để tế bào gốc tạo hồng cầu giàu hemoglobin bào thai HbF",
   "C. Thay toàn bộ máu bệnh nhân bằng máu nhân tạo",
   "D. Dùng CRISPR diệt vi khuẩn gây bệnh trong mạch máu"
  ],
  "correctAnswer": "B",
  "explanation": "[M1] Casgevy chỉnh sửa tế bào gốc ngoài cơ thể tại enhancer của BCL11A, bật lại sản xuất HbF; HbF không kết tụ như hemoglobin S nên bù đắp khiếm khuyết."
 },
 {
  "id": 31207,
  "type": "fill_blank",
  "content": "Nếu tỉ lệ đáp ứng 93,5% giữ nguyên, trong 200 bệnh nhân được điều trị tương tự, số người kì vọng không có cơn tắc mạch nặng trong ít nhất 12 tháng là bao nhiêu người? (Chỉ ghi số)",
  "options": [],
  "correctAnswer": "187",
  "explanation": "[M2] 200 × 93,5% = 200 × 0,935 = 187 người."
 },
 {
  "id": 31208,
  "type": "multiple_choice",
  "content": "Nhận định nào sau đây đúng nhất về đánh đổi của liệu pháp Casgevy?",
  "options": [
   "A. Chỉnh sửa ngoài cơ thể cho phép kiểm tra tế bào trước khi truyền lại, nhưng hóa trị điều kiện và chi phí, hạ tầng chuyên sâu là rào cản lớn",
   "B. Vì dùng tế bào của chính bệnh nhân nên không có bất kì rủi ro nào",
   "C. Liệu pháp truyền CRISPR trực tiếp vào tĩnh mạch nên rất đơn giản",
   "D. Sau điều trị không cần theo dõi vì nguy cơ dài hạn đã được loại trừ hoàn toàn"
  ],
  "correctAnswer": "A",
  "explanation": "[M3] Ex vivo giúp kiểm soát chất lượng sản phẩm, nhưng bệnh nhân vẫn phải hóa trị điều kiện, cần trung tâm chuyên sâu và theo dõi dài hạn về off-target, ung thư thứ phát; chi phí rất cao hạn chế tiếp cận."
 },
 {
  "id": 31209,
  "type": "true_false",
  "content": "Xét các mệnh đề sau về Casgevy:",
  "options": [],
  "propositions": [
   "Casgevy là liệu pháp CRISPR đầu tiên được FDA phê duyệt, vào tháng 12/2023.",
   "Hemoglobin bào thai HbF kết tụ mạnh hơn hemoglobin S khi mất oxy.",
   "Tế bào được chỉnh sửa là tế bào gốc tạo máu của chính bệnh nhân.",
   "Bệnh nhân không cần hóa trị trước khi nhận lại tế bào đã chỉnh sửa."
  ],
  "correctAnswer": {
   "0": "true",
   "1": "false",
   "2": "true",
   "3": "false"
  },
  "explanation": "[M1] a) Đúng. b) Sai, HbF không kết tụ như HbS. c) Đúng. d) Sai, hóa trị điều kiện để dọn chỗ trong tủy là bắt buộc."
 },
 {
  "id": 31210,
  "type": "drag_drop",
  "content": "Kéo thả các thẻ vào đúng trình tự liệu trình Casgevy: Đầu tiên bác sĩ [1] của bệnh nhân; trong phòng thí nghiệm, CRISPR/Cas9 [2]; bệnh nhân được [3] để dọn chỗ trong tủy; cuối cùng tế bào đã chỉnh sửa được [4] và tạo hồng cầu giàu HbF.",
  "choices": [
   "lấy tế bào gốc tạo máu",
   "cắt vùng tăng cường của gen BCL11A",
   "hóa trị điều kiện",
   "truyền trở lại cơ thể"
  ],
  "correctAnswer": [
   "lấy tế bào gốc tạo máu",
   "cắt vùng tăng cường của gen BCL11A",
   "hóa trị điều kiện",
   "truyền trở lại cơ thể"
  ],
  "explanation": "[M2] Trình tự đúng: lấy tế bào gốc → chỉnh sửa BCL11A ngoài cơ thể → hóa trị điều kiện → truyền lại tế bào."
 },
 {
  "id": 31211,
  "type": "multiple_choice",
  "content": "<div class='reading-passage'><b>Đọc văn bản sau và trả lời các câu hỏi từ 11 đến 15:</b><br>Điện phân là quá trình dùng dòng điện một chiều để ép một phản ứng oxi hóa – khử không tự xảy ra phải diễn ra. Điện cực nối với cực âm của nguồn gọi là catot: tại đây các ion dương hoặc phân tử nhận electron, tức xảy ra sự khử. Điện cực nối với cực dương gọi là anot: tại đây xảy ra sự oxi hóa, chất nhường electron cho mạch ngoài. Điện phân khác pin điện hóa ở chỗ pin tự phát điện từ phản ứng hóa học, còn điện phân tiêu thụ điện năng để tạo ra chất mới.<br><img src='file/vlcma023-kh02-may-dien-phan-pem.jpg' alt='Máy điện phân màng trao đổi proton PEM tách nước thành hydro và oxi' style='width:100%;max-width:640px;height:auto;display:block;margin:12px auto 6px'><div style='text-align:center'><i>Hình 1. Máy điện phân màng trao đổi proton (PEM) áp suất cao dùng để tách nước thành hydro và oxi.</i><br><span style='font-size:13px;color:#64748b'>Ảnh: Bộ Năng lượng Hoa Kỳ (DOE), qua Wikimedia Commons — Public domain.</span></div><br>Điện phân nước (có thêm chất điện li để dẫn điện) cho khí hiđrô ở catot: 2H<sub>2</sub>O + 2e<sup>−</sup> → H<sub>2</sub> + 2OH<sup>−</sup>, và khí oxi ở anot: 2H<sub>2</sub>O → O<sub>2</sub> + 4H<sup>+</sup> + 4e<sup>−</sup>. Cộng hai quá trình được 2H<sub>2</sub>O → 2H<sub>2</sub> + O<sub>2</sub>, nên ở cùng điều kiện nhiệt độ và áp suất, thể tích khí hiđrô thu được gấp đôi thể tích khí oxi. Điện phân còn được dùng để mạ điện, luyện nhôm từ Al<sub>2</sub>O<sub>3</sub> nóng chảy và sản xuất NaOH, Cl<sub>2</sub>, H<sub>2</sub> từ dung dịch NaCl.<br><br>Lượng chất tạo thành ở điện cực tuân theo định luật Faraday: m = AIt/(nF), trong đó m là khối lượng chất (gam), A là khối lượng mol nguyên tử của chất, I là cường độ dòng điện (ampe), t là thời gian điện phân (giây), n là số electron trao đổi để tạo một nguyên tử chất đó và F ≈ 96.500 C/mol là hằng số Faraday. Chẳng hạn khi điện phân dung dịch CuSO<sub>4</sub> với điện cực trơ, ion Cu<sup>2+</sup> nhận 2 electron ở catot: Cu<sup>2+</sup> + 2e<sup>−</sup> → Cu, nên n = 2 đối với đồng.<br>(Nguồn tham khảo: kiến thức Hóa học THPT về điện phân và định luật Faraday.)</div>Trong điện phân nước, quá trình xảy ra ở catot (cực âm) là gì?",
  "options": [
   "A. Nước bị oxi hóa tạo khí oxi",
   "B. Nước bị khử tạo khí hiđrô",
   "C. Ion OH<sup>−</sup> nhường electron tạo nước",
   "D. Khí hiđrô bị oxi hóa thành nước"
  ],
  "correctAnswer": "B",
  "explanation": "[M1] Catot là cực âm, nơi xảy ra sự khử: 2H<sub>2</sub>O + 2e<sup>−</sup> → H<sub>2</sub> + 2OH<sup>−</sup>, giải phóng khí hiđrô."
 },
 {
  "id": 31212,
  "type": "multiple_choice",
  "content": "Điện phân nước thu được 8 lít khí hiđrô ở catot. Ở cùng điều kiện nhiệt độ và áp suất, thể tích khí oxi thu được ở anot là",
  "options": [
   "A. 2 lít",
   "B. 4 lít",
   "C. 8 lít",
   "D. 16 lít"
  ],
  "correctAnswer": "B",
  "explanation": "[M2] Phương trình 2H<sub>2</sub>O → 2H<sub>2</sub> + O<sub>2</sub> cho tỉ lệ thể tích H<sub>2</sub> : O<sub>2</sub> = 2 : 1 ở cùng điều kiện, nên 8 lít H<sub>2</sub> đi kèm 4 lít O<sub>2</sub>."
 },
 {
  "id": 31213,
  "type": "fill_blank",
  "content": "Điện phân dung dịch CuSO<sub>4</sub> với điện cực trơ bằng dòng điện 2,0 A trong 9.650 giây. Khối lượng đồng bám vào catot là bao nhiêu gam? (Cho Cu = 64, F = 96.500 C/mol; chỉ ghi số, dùng dấu phẩy thập phân)",
  "options": [],
  "correctAnswer": "6,4",
  "explanation": "[M3] Theo định luật Faraday m = AIt/(nF) = 64 × 2,0 × 9.650/(2 × 96.500) = 6,4 gam. Kiểm tra: điện lượng 19.300 C tương ứng 0,20 mol electron, tạo 0,10 mol Cu."
 },
 {
  "id": 31214,
  "type": "multiple_select",
  "content": "Những ứng dụng nào sau đây dựa trên quá trình điện phân?",
  "options": [
   "A. Mạ một lớp kim loại mỏng lên bề mặt đồ vật",
   "B. Luyện nhôm từ Al<sub>2</sub>O<sub>3</sub> nóng chảy",
   "C. Sản xuất NaOH và khí Cl<sub>2</sub> từ dung dịch NaCl",
   "D. Tạo ra điện năng như trong pin Galvani"
  ],
  "correctAnswer": [
   "A",
   "B",
   "C"
  ],
  "explanation": "[M2] Mạ điện, luyện nhôm và điện phân nước muối đều là ứng dụng của điện phân. Pin Galvani ngược lại: phản ứng hóa học tự phát sinh ra điện."
 },
 {
  "id": 31215,
  "type": "true_false",
  "content": "Xét các mệnh đề sau về điện phân:",
  "options": [],
  "propositions": [
   "Catot là điện cực nối với cực âm của nguồn điện một chiều.",
   "Ở anot xảy ra sự khử, chất nhận electron từ mạch ngoài.",
   "Khi điện phân nước, thể tích khí hiđrô thu được gấp đôi thể tích khí oxi ở cùng điều kiện.",
   "Điện phân là quá trình tự xảy ra mà không cần cung cấp điện năng."
  ],
  "correctAnswer": {
   "0": "true",
   "1": "false",
   "2": "true",
   "3": "false"
  },
  "explanation": "[M1] a) Đúng. b) Sai, anot là nơi xảy ra sự oxi hóa. c) Đúng theo tỉ lệ 2H<sub>2</sub> : O<sub>2</sub>. d) Sai, điện phân tiêu thụ điện năng để ép phản ứng không tự xảy ra."
 },
 {
  "id": 31216,
  "type": "multiple_choice",
  "content": "<div class='reading-passage'><b>Đọc văn bản sau và trả lời các câu hỏi từ 16 đến 20:</b><br>Nhiều loài cá hồi sinh ra ở thượng nguồn sông nước ngọt, khi còn nhỏ (cá con xuôi dòng, gọi là smolt) bơi ra biển lớn lên, rồi cá trưởng thành quay ngược dòng về đúng nơi sinh sản. Đập thủy điện cắt đứt hành trình hai chiều này: cá trưởng thành bị chặn ở hạ lưu, còn smolt xuôi dòng có thể phải đi qua tua-bin, cửa xả tràn hoặc đường dẫn vòng. Ngoài nguy cơ bị thương, cá còn bị chậm trễ trước đập, tiêu hao năng lượng và dễ bị cá săn mồi ăn thịt; hồ chứa phía trên đập cũng làm thay đổi dòng chảy, nhiệt độ và nơi đẻ trứng.<br><img src='file/vlcma-kh31-04-salmon-dam.jpg' alt='Ảnh chụp đập Winchester và thang cá trên sông North Umpqua, bang Oregon, Mỹ' style='width:100%;max-width:640px;height:auto;display:block;margin:12px auto 6px'><div style='text-align:center'><i>Hình 1. Đập Winchester trên sông North Umpqua (bang Oregon, Mỹ), nơi có thang cá giúp cá di cư vượt qua đập.</i><br><span style='font-size:13px;color:#64748b'>Ảnh: Gary Halvorson, Oregon State Archives / Wikimedia Commons — CC BY 4.0.</span></div><br>Để cá trưởng thành ngược dòng, người ta xây thang cá gồm nhiều bể nối tiếp, mỗi bể chênh nhau một độ cao nhỏ, kèm dòng nước dẫn dụ để cá tìm thấy lối vào. Với smolt xuôi dòng, lưới chắn và đường dẫn vòng (bypass) đưa cá tránh tua-bin. Nghiên cứu ở Thụy Điển ước tính tỉ lệ sống sót qua tua-bin của smolt cá hồi Đại Tây Dương khoảng 90,3–94,7%, nhưng cá trưởng thành sau sinh sản quay về biển chỉ còn 54,7–74,8%, vì cá lớn dễ va vào cánh tua-bin hơn. Tốc độ di cư cũng quan trọng: cá bị giữ lâu trước đập sẽ đến biển muộn, lỡ thời điểm thức ăn dồi dào.<br><br>Tác động của nhiều đập trên cùng một sông nhân dồn theo kiểu tích lũy: nếu mỗi đập cho 95% cá qua được, qua 8 đập chỉ còn khoảng 66% như Bảng 1, dù từng đập riêng lẻ trông khá an toàn. Các giải pháp gồm thang cá và đường dẫn vòng hiệu quả cả hai chiều, giảm vận hành tua-bin vào mùa di cư, khôi phục dòng chảy tự nhiên, và với những đập ít giá trị điện, tháo dỡ đập để mở lại sông. Đổi lại, thủy điện là nguồn điện ít phát thải và đập còn phục vụ chống lũ, tưới tiêu, nên quyết định phải cân nhắc cả năng lượng, sinh kế và hệ sinh thái, dựa trên số liệu theo dõi cá bằng thẻ PIT hoặc sóng âm.<br><table class='w-full text-center border border-gray-300 my-3'><thead><tr><th class='bg-slate-100 border p-1'>Số đập cá phải qua</th><th class='bg-slate-100 border p-1'>Tỉ lệ sống sót tích lũy (%)</th></tr></thead><tbody><tr><td class='border p-1'>1 đập</td><td class='border p-1'>95</td></tr><tr><td class='border p-1'>2 đập</td><td class='border p-1'>90</td></tr><tr><td class='border p-1'>4 đập</td><td class='border p-1'>81</td></tr><tr><td class='border p-1'>8 đập</td><td class='border p-1'>66</td></tr></tbody></table><div style='text-align:center'><i>Bảng 1. Tỉ lệ cá sống sót tích lũy trong mô hình minh họa: mỗi đập cho 95% cá qua được, nhưng qua 8 đập chỉ còn khoảng 66%.</i></div><br>(Nguồn tham khảo: Ferguson và cộng sự, tổng quan về cá qua đập thủy điện; Nyqvist và cộng sự, Ecology of Freshwater Fish, 2017; Cục Cá và Động vật hoang dã Hoa Kỳ, tài liệu về cá hồi di cư.)</div>Đập thủy điện gây khó khăn cho cá hồi chủ yếu vì",
  "options": [
   "A. Nước hồ chứa quá trong nên cá không tìm được thức ăn",
   "B. Nó chặn hành trình di cư cả hai chiều: cá trưởng thành ngược dòng sinh sản và cá con xuôi dòng ra biển",
   "C. Cá hồi không thể sống trong nước ngọt",
   "D. Tua-bin làm nước sông mặn như nước biển"
  ],
  "correctAnswer": "B",
  "explanation": "[M1] Cá hồi di cư hai chiều trong đời; đập chặn cá trưởng thành ngược dòng và gây nguy hiểm, chậm trễ cho smolt xuôi dòng."
 },
 {
  "id": 31217,
  "type": "fill_blank",
  "content": "Một đàn smolt bơi được 60 km trong 5 ngày. Tốc độ di cư trung bình của đàn là bao nhiêu km/ngày? (Chỉ ghi số)",
  "options": [],
  "correctAnswer": "12",
  "explanation": "[M2] Tốc độ trung bình = 60 km / 5 ngày = 12 km/ngày."
 },
 {
  "id": 31218,
  "type": "true_false",
  "content": "Xét các mệnh đề sau về cá hồi và đập thủy điện:",
  "options": [],
  "propositions": [
   "Thang cá cho cá trưởng thành ngược dòng cũng tự động giải quyết hoàn toàn nguy hiểm cho smolt xuôi dòng qua tua-bin.",
   "Cá trưởng thành lớn dễ va vào cánh tua-bin nên tỉ lệ sống sót qua tua-bin thấp hơn smolt.",
   "Nhiều đập trên cùng một sông gây tử vong tích lũy dù mỗi đập riêng lẻ cho phần lớn cá qua được.",
   "Đập chỉ ảnh hưởng cá trưởng thành ngược dòng, không ảnh hưởng cá con xuôi dòng."
  ],
  "correctAnswer": {
   "0": "false",
   "1": "true",
   "2": "true",
   "3": "false"
  },
  "explanation": "[M1] a) Sai, xuôi dòng cần đường dẫn vòng/lưới chắn riêng. b) Đúng theo số liệu Thụy Điển. c) Đúng, tỉ lệ sống sót nhân dồn. d) Sai, cả hai chiều di cư đều bị ảnh hưởng."
 },
 {
  "id": 31219,
  "type": "multiple_choice",
  "content": "Dựa vào Bảng 1 và ngữ liệu, kết luận nào sau đây hợp lí nhất?",
  "options": [
   "A. Đánh giá tác động phải xét cả chuỗi đập và cả hai chiều di cư, vì tỉ lệ sống sót nhân dồn qua từng đập",
   "B. Mỗi đập cho 95% cá qua nên chuỗi 8 đập vẫn giữ được 95% cá",
   "C. Chỉ cần xây thang cá ngược dòng là quần thể cá hồi chắc chắn phục hồi",
   "D. Tháo dỡ mọi đập luôn là giải pháp tốt nhất trong mọi trường hợp"
  ],
  "correctAnswer": "A",
  "explanation": "[M3] 0,95<sup>8</sup> ≈ 0,66 nên tác động tích lũy đáng kể; giải pháp phải gồm cả ngược dòng, xuôi dòng và cân nhắc vai trò của đập."
 },
 {
  "id": 31220,
  "type": "drag_drop",
  "content": "Kéo thả các thẻ vào đúng vòng đời cá hồi di cư: Cá hồi nở từ trứng ở [1]; lớn lên thành smolt rồi [2]; ở biển cá [3]; khi trưởng thành cá [4] để sinh sản.",
  "choices": [
   "thượng nguồn sông nước ngọt",
   "xuôi dòng ra biển",
   "tăng trưởng thành cá trưởng thành",
   "ngược dòng về nơi sinh sản"
  ],
  "correctAnswer": [
   "thượng nguồn sông nước ngọt",
   "xuôi dòng ra biển",
   "tăng trưởng thành cá trưởng thành",
   "ngược dòng về nơi sinh sản"
  ],
  "explanation": "[M2] Vòng đời: trứng ở thượng nguồn → smolt xuôi dòng ra biển → lớn lên ở biển → trưởng thành ngược dòng sinh sản."
 },
 {
  "id": 31221,
  "type": "multiple_choice",
  "content": "<div class='reading-passage'><b>Đọc văn bản sau và trả lời các câu hỏi từ 21 đến 25:</b><br>Bụi mịn PM2.5 — hạt có đường kính khí động không quá 2,5 µm — xâm nhập sâu vào phổi và liên quan đến bệnh hô hấp, tim mạch. Trạm quan trắc chuẩn của cơ quan môi trường cho số liệu đáng tin cậy nhưng đắt (từ khoảng 10.000 USD trở lên) nên thưa thớt, thường chỉ đo nền ô nhiễm của cả vùng. Cảm biến chi phí thấp như PurpleAir giá khoảng 260 USD, nhỏ gọn, gửi số liệu qua Wi-Fi, cho phép lập mạng lưới dày tới từng khu phố, trường học hay ven đường — nơi con người thực sự hít thở.<br><img src='file/vlcma-kh31-05-air-sensor.jpg' alt='Ảnh chụp cảm biến PurpleAir trong túi lưới đặt cạnh máy tham chiếu E-Sampler tại Kalisizo, Uganda' style='width:100%;max-width:640px;height:auto;display:block;margin:12px auto 6px'><div style='text-align:center'><i>Hình 1. Cảm biến PurpleAir (trong túi lưới, bên trái hộp xám) đặt cạnh máy tham chiếu E-Sampler tại Kalisizo, Uganda, để hiệu chuẩn số liệu.</i><br><span style='font-size:13px;color:#64748b'>Ảnh: Le và cộng sự, Atmospheric Pollution Research, 2025 — CC BY 4.0 (cắt từ hình gốc).</span></div><br><b>Nghiên cứu 1:</b><br>Cảm biến chi phí thấp đo PM2.5 bằng tán xạ laser: quạt hút không khí qua chùm tia, hạt bụi tán xạ ánh sáng tới đầu dò, máy đếm hạt theo các khoảng kích thước rồi quy đổi thành nồng độ khối lượng. Phép quy đổi phải giả định hình dạng và khối lượng riêng của hạt, nên thành phần bụi thay đổi sẽ gây sai số. Độ ẩm cao làm hạt hút nước, phình to và tán xạ mạnh hơn, khiến máy báo cao hơn thực tế. Vì vậy số liệu thô của cảm biến rẻ không thể dùng ngay như trạm chuẩn, dù chúng phản ứng nhanh với biến động ô nhiễm theo thời gian và không gian.<br><b>Nghiên cứu 2:</b><br>Cách khắc phục là đặt cảm biến cạnh trạm chuẩn một thời gian (đồng vị trí) để xây dựng phương trình hiệu chuẩn có xét độ ẩm. Nghiên cứu của Barkjohn và cộng sự trên khắp nước Mỹ, với gần 12.000 cặp số liệu ngày, thấy PurpleAir báo cao hơn trạm chuẩn khoảng 40%; sau hiệu chuẩn, sai số RMSE giảm từ 8 xuống 3 µg/m³. Ở Uganda, mạng 27 cảm biến PurpleAir sau hiệu chuẩn tại chỗ đạt R<sup>2</sup> = 0,92, RMSE giảm từ 20,37 xuống 3,83 µg/m³. Cảm biến rẻ vì thế bổ sung tốt cho trạm chuẩn trong cảnh báo khói cháy rừng, tìm điểm nóng ô nhiễm và đánh giá can thiệp, nhưng không thay thế trạm chuẩn khi cần kết luận pháp lí về tiêu chuẩn chất lượng không khí.<br><table class='w-full text-center border border-gray-300 my-3'><thead><tr><th class='bg-slate-100 border p-1'>Nghiên cứu</th><th class='bg-slate-100 border p-1'>RMSE số liệu thô (µg/m³)</th><th class='bg-slate-100 border p-1'>RMSE sau hiệu chuẩn (µg/m³)</th></tr></thead><tbody><tr><td class='border p-1'>Mỹ (Barkjohn 2021)</td><td class='border p-1'>8</td><td class='border p-1'>3</td></tr><tr><td class='border p-1'>Uganda (Le 2025)</td><td class='border p-1'>20,4</td><td class='border p-1'>3,8</td></tr></tbody></table><div style='text-align:center'><i>Bảng 1. Sai số RMSE của cảm biến PurpleAir trước và sau hiệu chuẩn trong nghiên cứu ở Mỹ và Uganda; hiệu chuẩn tại chỗ giảm sai số rõ rệt.</i></div><br>(Nguồn tham khảo: Barkjohn, Gantt và Clements, Atmospheric Measurement Techniques, 2021; Le và cộng sự, Atmospheric Pollution Research, 2025; Cơ quan Công viên Quốc gia Hoa Kỳ (NPS), đánh giá cảm biến PurpleAir.)</div>Cảm biến PM2.5 chi phí thấp ước tính nồng độ bụi bằng cách nào?",
  "options": [
   "A. Cân trực tiếp bụi đọng trên màng lọc bằng cân phân tích",
   "B. Đếm hạt qua tán xạ laser theo khoảng kích thước rồi quy đổi thành khối lượng với các giả định về hạt",
   "C. Đo độ dẫn điện của không khí",
   "D. Chụp ảnh vệ tinh rồi đếm từng hạt bụi"
  ],
  "correctAnswer": "B",
  "explanation": "[M1] Cảm biến quang học đếm hạt bằng tán xạ laser và quy đổi sang nồng độ khối lượng; giả định về hình dạng, khối lượng riêng và độ ẩm gây sai số."
 },
 {
  "id": 31222,
  "type": "multiple_choice",
  "content": "Một cảm biến báo PM2.5 thô là 35 µg/m³ và biết rằng loại cảm biến này thường báo cao hơn giá trị thật khoảng 40%. Giá trị thật ước tính vào khoảng",
  "options": [
   "A. 14 µg/m³",
   "B. 21 µg/m³",
   "C. 25 µg/m³",
   "D. 49 µg/m³"
  ],
  "correctAnswer": "C",
  "explanation": "[M3] Báo cao hơn 40% nghĩa là số báo = 1,40 × giá trị thật, nên giá trị thật ≈ 35/1,40 = 25 µg/m³."
 },
 {
  "id": 31223,
  "type": "fill_blank",
  "content": "Một chương trình có ngân sách 260.000 USD chỉ để mua cảm biến, mỗi cảm biến giá 260 USD. Chương trình mua được bao nhiêu cảm biến? (Chỉ ghi số)",
  "options": [],
  "correctAnswer": "1000",
  "explanation": "[M2] Số cảm biến = 260.000 / 260 = 1.000 chiếc, chưa kể chi phí lắp đặt và vận hành."
 },
 {
  "id": 31224,
  "type": "true_false",
  "content": "Xét các mệnh đề sau về cảm biến chất lượng không khí chi phí thấp:",
  "options": [],
  "propositions": [
   "Số liệu thô của cảm biến rẻ luôn chính xác như trạm chuẩn.",
   "Độ ẩm cao có thể làm cảm biến tán xạ laser báo PM2.5 cao hơn thực tế.",
   "Cảm biến chi phí thấp thay thế hoàn toàn trạm chuẩn trong kết luận pháp lí về tiêu chuẩn không khí.",
   "Đặt cảm biến cạnh trạm chuẩn để hiệu chuẩn tại chỗ giúp giảm sai số rõ rệt."
  ],
  "correctAnswer": {
   "0": "false",
   "1": "true",
   "2": "false",
   "3": "true"
  },
  "explanation": "[M1] a) Sai, số liệu thô có sai lệch hệ thống. b) Đúng, hạt hút nước phình to. c) Sai, cảm biến rẻ bổ sung chứ không thay trạm chuẩn. d) Đúng theo cả hai nghiên cứu."
 },
 {
  "id": 31225,
  "type": "multiple_select",
  "content": "Những ứng dụng nào sau đây phù hợp với mạng cảm biến PM2.5 chi phí thấp đã hiệu chuẩn?",
  "options": [
   "A. Lập bản đồ điểm nóng ô nhiễm theo khu phố, ven đường",
   "B. Cảnh báo sớm đợt khói cháy rừng lan tới cộng đồng",
   "C. Một mình kết luận một nhà máy vi phạm tiêu chuẩn pháp lí",
   "D. Đánh giá hiệu quả biện pháp giảm ô nhiễm tại một khu vực"
  ],
  "correctAnswer": [
   "A",
   "B",
   "D"
  ],
  "explanation": "[M2] Mạng dày, số liệu nhanh phù hợp cho bản đồ điểm nóng, cảnh báo khói và đánh giá can thiệp; kết luận pháp lí vẫn cần trạm chuẩn."
 },
 {
  "id": 31226,
  "type": "multiple_choice",
  "content": "<div class='reading-passage'><b>Đọc văn bản sau và trả lời các câu hỏi từ 26 đến 30:</b><br>Enzim là chất xúc tác sinh học, phần lớn có bản chất protein, giúp các phản ứng hóa học trong tế bào diễn ra nhanh ở điều kiện nhiệt độ và pH của cơ thể. Mỗi enzim có một vùng đặc biệt gọi là trung tâm hoạt động, nơi cơ chất gắn vào theo nguyên tắc khớp hình dạng và tính chất hóa học, vì vậy enzim thường có tính đặc hiệu cao với cơ chất. Enzim làm giảm năng lượng hoạt hóa của phản ứng nhưng không bị tiêu hao hay biến đổi sau phản ứng, nên một lượng nhỏ enzim có thể xúc tác cho rất nhiều phân tử cơ chất. Chẳng hạn enzim amylase trong nước bọt thủy phân tinh bột thành đường maltose ngay khi ta nhai cơm.<br><img src='file/vlcma025-kh04-pipet-phong-thi-nghiem.jpg' alt='Pipet đa kênh đưa mẫu vào đĩa vi giếng trong phòng thí nghiệm' style='width:100%;max-width:640px;height:auto;display:block;margin:12px auto 6px'><div style='text-align:center'><i>Hình 1. Pipet đa kênh đưa mẫu vào đĩa vi giếng trong phòng thí nghiệm sinh học phân tử.</i><br><span style='font-size:13px;color:#64748b'>Ảnh: David McClenaghan/CSIRO, qua Wikimedia Commons — CC BY 3.0.</span></div><br>Hoạt tính của enzim phụ thuộc mạnh vào nhiệt độ và pH. Khi nhiệt độ tăng, các phân tử chuyển động nhanh hơn, va chạm với enzim nhiều hơn nên tốc độ phản ứng tăng; nhưng vượt quá nhiệt độ tối ưu, protein enzim bị biến tính — mất cấu trúc không gian và trung tâm hoạt động — nên hoạt tính giảm nhanh. Mỗi enzim cũng có pH tối ưu riêng: pepsin trong dạ dày hoạt động tốt nhất ở pH khoảng 2, còn amylase nước bọt ở pH khoảng 7. Ngoài ra, khi nồng độ cơ chất tăng, tốc độ phản ứng tăng dần rồi bão hòa khi mọi trung tâm hoạt động đều đã bận.<br><br>Bảng 1 ghi hoạt tính tương đối của một enzim ở các nhiệt độ khác nhau, với pH và nồng độ cơ chất giữ không đổi; hoạt tính cao nhất được quy ước là 100%.<br><table class='w-full text-center border border-gray-300 my-3'><thead><tr><th class='bg-slate-100 border p-1'>Nhiệt độ (°C)</th><th class='bg-slate-100 border p-1'>Hoạt tính tương đối của enzim (%)</th></tr></thead><tbody><tr><td class='border p-1'>10</td><td class='border p-1'>20</td></tr><tr><td class='border p-1'>20</td><td class='border p-1'>45</td></tr><tr><td class='border p-1'>30</td><td class='border p-1'>75</td></tr><tr><td class='border p-1'>37</td><td class='border p-1'>100</td></tr><tr><td class='border p-1'>50</td><td class='border p-1'>55</td></tr><tr><td class='border p-1'>60</td><td class='border p-1'>10</td></tr></tbody></table><div style='text-align:center'><i>Bảng 1. Hoạt tính tương đối của enzim theo nhiệt độ (số liệu minh họa, pH và nồng độ cơ chất không đổi).</i></div><br>(Nguồn tham khảo: kiến thức Sinh học THPT về enzim; số liệu trong Bảng 1 là số liệu minh họa.)</div>Enzim làm tăng tốc độ phản ứng hóa học trong tế bào chủ yếu bằng cách nào?",
  "options": [
   "A. Tăng năng lượng hoạt hóa của phản ứng",
   "B. Giảm năng lượng hoạt hóa của phản ứng",
   "C. Cung cấp thêm cơ chất cho phản ứng",
   "D. Làm thay đổi sản phẩm cuối cùng của phản ứng"
  ],
  "correctAnswer": "B",
  "explanation": "[M1] Enzim giảm năng lượng hoạt hóa cần thiết để phản ứng xảy ra, nhờ đó phản ứng nhanh hơn nhiều mà enzim không bị tiêu hao."
 },
 {
  "id": 31227,
  "type": "multiple_choice",
  "content": "Dựa vào Bảng 1, so với mức tối ưu, hoạt tính của enzim ở 60 °C đã giảm đi bao nhiêu phần trăm?",
  "options": [
   "A. 10%",
   "B. 45%",
   "C. 55%",
   "D. 90%"
  ],
  "correctAnswer": "D",
  "explanation": "[M2] Hoạt tính tối ưu là 100% ở 37 °C, ở 60 °C chỉ còn 10% nên giảm 90% so với tối ưu, do enzim bị biến tính ở nhiệt độ cao."
 },
 {
  "id": 31228,
  "type": "fill_blank",
  "content": "Giả sử một enzim thủy phân hoàn toàn 1,62 gam tinh bột thành glucose theo sơ đồ (C<sub>6</sub>H<sub>10</sub>O<sub>5</sub>)<sub>n</sub> + nH<sub>2</sub>O → nC<sub>6</sub>H<sub>12</sub>O<sub>6</sub>. Khối lượng glucose tạo thành là bao nhiêu gam? (Cho khối lượng mol mắt xích C<sub>6</sub>H<sub>10</sub>O<sub>5</sub> là 162 g/mol, glucose là 180 g/mol; chỉ ghi số, dùng dấu phẩy thập phân)",
  "options": [],
  "correctAnswer": "1,8",
  "explanation": "[M3] Số mol mắt xích tinh bột = 1,62/162 = 0,010 mol, tạo 0,010 mol glucose. Khối lượng glucose = 0,010 × 180 = 1,8 gam, lớn hơn khối lượng tinh bột vì có nước tham gia thủy phân."
 },
 {
  "id": 31229,
  "type": "true_false",
  "content": "Xét các mệnh đề sau về enzim:",
  "options": [],
  "propositions": [
   "Sau mỗi phản ứng, enzim bị tiêu hao hết nên tế bào phải liên tục tổng hợp enzim mới cho từng phân tử cơ chất.",
   "Nhiệt độ quá cao làm protein enzim biến tính, mất trung tâm hoạt động.",
   "Enzim thường có tính đặc hiệu cao, chỉ xúc tác cho một hoặc một số cơ chất nhất định.",
   "Mọi enzim đều hoạt động tốt nhất ở pH = 7."
  ],
  "correctAnswer": {
   "0": "false",
   "1": "true",
   "2": "true",
   "3": "false"
  },
  "explanation": "[M2] a) Sai, enzim không bị tiêu hao sau phản ứng. b) Đúng, đó là lí do hoạt tính ở 60 °C trong Bảng 1 chỉ còn 10%. c) Đúng nhờ trung tâm hoạt động khớp cơ chất. d) Sai, pepsin tối ưu ở pH khoảng 2."
 },
 {
  "id": 31230,
  "type": "drag_drop",
  "content": "Kéo thả các thẻ vào đúng trình tự xúc tác của enzim: Cơ chất gắn vào [1] của enzim; tạo thành [2]; phản ứng xảy ra và tạo [3]; cuối cùng enzim [4] để tiếp tục xúc tác.",
  "choices": [
   "trung tâm hoạt động",
   "phức hợp enzim – cơ chất",
   "sản phẩm",
   "được giải phóng nguyên vẹn"
  ],
  "correctAnswer": [
   "trung tâm hoạt động",
   "phức hợp enzim – cơ chất",
   "sản phẩm",
   "được giải phóng nguyên vẹn"
  ],
  "explanation": "[M1] Trình tự: cơ chất vào trung tâm hoạt động → phức hợp enzim – cơ chất → sản phẩm → enzim giải phóng nguyên vẹn, sẵn sàng cho chu trình mới."
 },
 {
  "id": 31231,
  "type": "multiple_choice",
  "content": "<div class='reading-passage'><b>Đọc văn bản sau và trả lời các câu hỏi từ 31 đến 35:</b><br>Không khí chứa khoảng 78% khí nitơ N<sub>2</sub>, nhưng liên kết ba N≡N rất bền nên hầu hết cây trồng không dùng trực tiếp được. Cây họ đậu như đậu tương, đậu Hà Lan, cỏ linh lăng giải quyết bằng cách nuôi vi khuẩn cố định đạm (rhizobia) trong các nốt sần ở rễ. Cây cung cấp đường từ quang hợp cho vi khuẩn; đổi lại vi khuẩn biến N<sub>2</sub> thành amoniac NH<sub>3</sub> để cây tổng hợp axit amin và protein. Nhờ quan hệ cộng sinh này, ruộng họ đậu cần ít phân đạm hơn và để lại đạm cho vụ sau.<br><img src='file/vlcma-kh31-07-root-nodules.jpg' alt='Ảnh chụp rễ cây đậu lăng với các nốt sần cố định đạm' style='width:100%;max-width:640px;height:auto;display:block;margin:12px auto 6px'><div style='text-align:center'><i>Hình 1. Rễ cây đậu lăng (Lens culinaris) với các nốt sần nhỏ, nơi vi khuẩn rhizobia cộng sinh cố định đạm.</i><br><span style='font-size:13px;color:#64748b'>Ảnh: Nikki Romero, USDA-NRCS / Wikimedia Commons — Public domain (cắt từ ảnh gốc).</span></div><br>Vi khuẩn xâm nhập qua lông hút của rễ, cây tạo nốt sần bao quanh chúng. Trong nốt sần, enzyme nitrogenase của vi khuẩn xúc tác phản ứng N<sub>2</sub> + 8H<sup>+</sup> + 8e<sup>−</sup> → 2NH<sub>3</sub> + H<sub>2</sub>, tiêu tốn khoảng 16 ATP cho mỗi phân tử N<sub>2</sub> — một quá trình rất tốn năng lượng do cây trả bằng sản phẩm quang hợp. Nitrogenase bị oxy phá hủy, nhưng vi khuẩn vẫn cần oxy để hô hấp tạo ATP; protein leghemoglobin trong nốt sần, làm nốt sần hoạt động có màu hồng, giữ nồng độ oxy tự do rất thấp đồng thời vận chuyển oxy tới vi khuẩn. Khi đất đã giàu đạm khoáng, cây giảm tạo nốt sần vì lấy đạm từ đất rẻ hơn nuôi vi khuẩn.<br><br>Lượng đạm cố định thay đổi lớn theo loài, đất và khí hậu: một đánh giá quy mô lớn ở lưu vực sông Mississippi ước tính trung bình đậu tương cố định khoảng 84 kg N/ha và cỏ linh lăng khoảng 152 kg N/ha trong một vụ. Tuy nhiên hạt đậu tương thu hoạch mang đi phần lớn đạm đó, nên lượng đạm còn lại cho vụ sau ít hơn con số cố định. Luân canh họ đậu giúp giảm phân đạm tổng hợp — vốn tốn nhiều năng lượng để sản xuất — nhưng bón thừa đạm, hạn hán, thiếu phốtpho hay vi khuẩn không tương thích với giống cây đều làm cố định đạm kém hiệu quả; đạm dư thừa còn có thể rửa trôi hoặc phát thải khí N<sub>2</sub>O gây hiệu ứng nhà kính.<br><svg viewBox=\"0 0 640 430\" width=\"640\" height=\"430\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Arial, Helvetica, sans-serif\" role=\"img\" style=\"width:100%;max-width:640px;height:auto;display:block;margin:12px auto 6px\"><title>Lượng đạm cố định trung bình của đậu tương và cỏ linh lăng</title><rect x=\"93\" y=\"24\" width=\"22\" height=\"14\" fill=\"#0f5e63\" stroke=\"#111111\" stroke-width=\"1\"/><text x=\"123\" y=\"36\" font-size=\"14.5\" fill=\"#111111\">Trung bình vùng Mississippi</text><path d=\"M98 348.0 H612\" stroke=\"#d9e6e1\" stroke-width=\"1\"/><text x=\"88\" y=\"353.0\" font-size=\"14\" fill=\"#51635f\" text-anchor=\"end\">0</text><path d=\"M98 275.5 H612\" stroke=\"#d9e6e1\" stroke-width=\"1\"/><text x=\"88\" y=\"280.5\" font-size=\"14\" fill=\"#51635f\" text-anchor=\"end\">40</text><path d=\"M98 203.0 H612\" stroke=\"#d9e6e1\" stroke-width=\"1\"/><text x=\"88\" y=\"208.0\" font-size=\"14\" fill=\"#51635f\" text-anchor=\"end\">80</text><path d=\"M98 130.5 H612\" stroke=\"#d9e6e1\" stroke-width=\"1\"/><text x=\"88\" y=\"135.5\" font-size=\"14\" fill=\"#51635f\" text-anchor=\"end\">120</text><path d=\"M98 58.0 H612\" stroke=\"#d9e6e1\" stroke-width=\"1\"/><text x=\"88\" y=\"63.0\" font-size=\"14\" fill=\"#51635f\" text-anchor=\"end\">160</text><path d=\"M98 58 V348 H612\" fill=\"none\" stroke=\"#111111\" stroke-width=\"1.6\"/><text x=\"26\" y=\"207\" font-size=\"15.5\" font-weight=\"bold\" fill=\"#111111\" text-anchor=\"middle\" transform=\"rotate(-90 26 207)\">Đạm cố định (kg N/ha)</text><rect x=\"190.5\" y=\"195.8\" width=\"72.0\" height=\"152.2\" fill=\"#57b8ad\" stroke=\"#111111\" stroke-width=\"1.2\"/><text x=\"226.5\" y=\"186.8\" font-size=\"16\" font-weight=\"bold\" fill=\"#111111\" text-anchor=\"middle\">84</text><text x=\"226.5\" y=\"372\" font-size=\"14.5\" fill=\"#111111\" text-anchor=\"middle\">Đậu tương</text><rect x=\"447.5\" y=\"72.5\" width=\"72.0\" height=\"275.5\" fill=\"#0f5e63\" stroke=\"#111111\" stroke-width=\"1.2\"/><text x=\"483.5\" y=\"63.5\" font-size=\"16\" font-weight=\"bold\" fill=\"#111111\" text-anchor=\"middle\">152</text><text x=\"483.5\" y=\"372\" font-size=\"14.5\" fill=\"#111111\" text-anchor=\"middle\">Cỏ linh lăng</text></svg><div style='text-align:center'><i>Hình 2. Lượng đạm cố định trung bình của đậu tương và cỏ linh lăng trong đánh giá ở lưu vực sông Mississippi, Hoa Kỳ.</i></div><br>(Nguồn tham khảo: Herridge, Peoples và Boddey, Plant and Soil, 2008; đánh giá cố định đạm cộng sinh của đậu tương và cỏ linh lăng ở lưu vực Mississippi; tài liệu về nitrogenase và leghemoglobin.)</div>Quan hệ cộng sinh giữa cây họ đậu và vi khuẩn rhizobia hoạt động theo nguyên tắc nào?",
  "options": [
   "A. Cây cung cấp đường từ quang hợp, vi khuẩn cố định N<sub>2</sub> thành dạng đạm cây dùng được",
   "B. Vi khuẩn quang hợp thay cây, cây cung cấp đạm cho vi khuẩn",
   "C. Cây hút trực tiếp N<sub>2</sub> qua lá rồi chuyển cho vi khuẩn",
   "D. Vi khuẩn phân giải rễ cây để lấy đạm"
  ],
  "correctAnswer": "A",
  "explanation": "[M1] Đây là trao đổi hai chiều: cây trả cacbon quang hợp, vi khuẩn dùng nitrogenase biến N<sub>2</sub> thành NH<sub>3</sub> cho cây."
 },
 {
  "id": 31232,
  "type": "fill_blank",
  "content": "Nitrogenase tiêu tốn khoảng 16 ATP cho mỗi phân tử N<sub>2</sub> được cố định. Với 1.600 phân tử ATP, số phân tử N<sub>2</sub> cố định được là bao nhiêu? (Chỉ ghi số)",
  "options": [],
  "correctAnswer": "100",
  "explanation": "[M2] Số phân tử N<sub>2</sub> = 1.600 / 16 = 100 phân tử."
 },
 {
  "id": 31233,
  "type": "multiple_choice",
  "content": "Một nông dân trồng đậu tương trên đất nghèo đạm nhưng ruộng trước đây chưa từng trồng họ đậu. Biện pháp nào hợp lí nhất để tăng cố định đạm sinh học?",
  "options": [
   "A. Bón thật nhiều phân đạm ngay từ đầu vụ để kích thích cây tạo nốt sần",
   "B. Trộn hạt với chế phẩm vi khuẩn rhizobia đúng chủng cho đậu tương, kiểm tra nốt sần hồng và tránh bón đạm thừa",
   "C. Phun thuốc diệt khuẩn toàn ruộng để rễ sạch bệnh",
   "D. Ngâm hạt trong nước muối đặc trước khi gieo"
  ],
  "correctAnswer": [
   "B"
  ],
  "explanation": "[M3] Đất chưa trồng họ đậu có thể thiếu rhizobia tương thích nên cần chủng vi khuẩn đúng loài; đạm khoáng thừa ức chế tạo nốt sần, nốt hồng cho thấy leghemoglobin đang hoạt động."
 },
 {
  "id": 31234,
  "type": "true_false",
  "content": "Xét các mệnh đề sau về cố định đạm ở cây họ đậu:",
  "options": [],
  "propositions": [
   "Bản thân cây họ đậu có enzyme nitrogenase trong tế bào rễ.",
   "Leghemoglobin giữ oxy tự do ở mức thấp nhưng vẫn cấp oxy cho vi khuẩn hô hấp.",
   "Đất giàu đạm khoáng làm cây giảm tạo nốt sần.",
   "Mọi vi khuẩn trong đất đều cố định đạm trong nốt sần của cây họ đậu."
  ],
  "correctAnswer": {
   "0": "false",
   "1": "true",
   "2": "true",
   "3": "false"
  },
  "explanation": "[M1] a) Sai, nitrogenase thuộc về vi khuẩn. b) Đúng. c) Đúng, cây ưu tiên đạm đất rẻ hơn. d) Sai, chỉ rhizobia tương thích mới cộng sinh tạo nốt sần."
 },
 {
  "id": 31235,
  "type": "multiple_select",
  "content": "Trồng cây họ đậu trong luân canh mang lại những lợi ích nào sau đây?",
  "options": [
   "A. Giảm nhu cầu phân đạm tổng hợp cho vụ sau",
   "B. Bổ sung đạm sinh học vào hệ thống canh tác",
   "C. Cung cấp hạt giàu protein cho người và vật nuôi",
   "D. Tạo đạm từ không khí mà không tốn năng lượng của cây"
  ],
  "correctAnswer": [
   "A",
   "B",
   "C"
  ],
  "explanation": "[M2] Họ đậu bổ sung đạm, giảm phân bón và cho hạt giàu protein; nhưng cố định đạm tốn nhiều ATP do cây cung cấp qua quang hợp."
 },
 {
  "id": 31236,
  "type": "multiple_choice",
  "content": "<div class='reading-passage'><b>Đọc văn bản sau và trả lời các câu hỏi từ 36 đến 40:</b><br>Máy tính lượng tử siêu dẫn dùng các mạch điện siêu dẫn ở nhiệt độ khoảng 15 mili-kelvin — lạnh hơn cả không gian liên sao (khoảng 2,7 K) — làm qubit. Khác bit cổ điển chỉ nhận giá trị 0 hoặc 1, qubit có thể ở trạng thái chồng chập của 0 và 1, và nhiều qubit có thể vướng víu lượng tử với nhau. Một hệ n qubit được mô tả bởi 2<sup>n</sup> biên độ xác suất; thuật toán lượng tử sắp xếp giao thoa giữa các biên độ để đáp án đúng được khuếch đại, đáp án sai triệt tiêu lẫn nhau, thay vì “thử mọi đáp án cùng lúc rồi đọc ra” như cách hiểu phổ biến sai lầm.<br><img src='file/vlcma-kh31-08-quantum.jpg' alt='Ảnh chụp hệ máy tính lượng tử IBM Quantum System One với vỏ kính hình trụ' style='width:100%;max-width:640px;height:auto;display:block;margin:12px auto 6px'><div style='text-align:center'><i>Hình 1. Hệ máy tính lượng tử IBM Quantum System One tại Ehningen (Đức); bên trong vỏ kính là tủ lạnh pha loãng giữ chip qubit ở nhiệt độ gần độ không tuyệt đối.</i><br><span style='font-size:13px;color:#64748b'>Ảnh: IBM Research / Wikimedia Commons — CC BY 2.0.</span></div><br><b>Nghiên cứu 1:</b><br>IBM là một trong các hãng dẫn đầu hướng qubit siêu dẫn. Bộ xử lí Eagle năm 2021 có 127 qubit, Heron r1 năm 2023 có 133 qubit và Heron r2 năm 2024 có 156 qubit. Quan trọng hơn số lượng là chất lượng: tỉ lệ lỗi của cổng hai qubit trên Heron r2 vào khoảng 0,3%, và hệ thống chạy được mạch chứa tới khoảng 5.000 phép toán hai qubit. Dù vậy lỗi vẫn tích lũy nhanh: nếu mỗi cổng độc lập có xác suất thành công 99,7% thì sau 1.000 cổng, xác suất không lỗi nào chỉ còn khoảng (0,997)<sup>1000</sup>.<br><b>Nghiên cứu 2:</b><br>Để tính toán tin cậy, cần sửa lỗi lượng tử: mã hóa một qubit logic vào nhiều qubit vật lí, liên tục đo các qubit phụ để phát hiện lỗi mà không phá trạng thái dữ liệu. Năm 2024, Google công bố chip Willow cho thấy khi tăng kích thước mã sửa lỗi, tỉ lệ lỗi logic giảm theo cấp số nhân — cột mốc “dưới ngưỡng” mà giới nghiên cứu chờ đợi hàng thập kỉ. IBM theo đuổi mã qLDPC tiết kiệm qubit hơn và đặt mục tiêu hệ chịu lỗi quy mô lớn vào cuối thập kỉ này. Trong lúc chờ đợi, máy lượng tử hiện nay đã hữu ích cho nghiên cứu mô phỏng vật liệu, hóa học lượng tử ở quy mô vừa, nhưng chưa thay thế máy tính cổ điển trong các bài toán thường ngày.<br>(Nguồn tham khảo: IBM, lộ trình và thông số bộ xử lí Heron r2, 2024; Google Quantum AI, Nature, 2024 (chip Willow).)</div>Cách hiểu đúng về qubit và thuật toán lượng tử là",
  "options": [
   "A. Qubit chứa sẵn mọi đáp án và máy đọc ra đáp án đúng ngay lập tức",
   "B. Qubit ở trạng thái chồng chập, thuật toán dùng giao thoa khuếch đại biên độ đáp án đúng và triệt tiêu đáp án sai",
   "C. Qubit chỉ là bit cổ điển chạy nhanh hơn",
   "D. Máy lượng tử không cần đo kết quả"
  ],
  "correctAnswer": "B",
  "explanation": "[M1] Sức mạnh lượng tử đến từ chồng chập, vướng víu và giao thoa biên độ xác suất, không phải đọc trực tiếp mọi đáp án."
 },
 {
  "id": 31237,
  "type": "multiple_choice",
  "content": "Một hệ 10 qubit được mô tả bởi bao nhiêu biên độ xác suất?",
  "options": [
   "A. 10",
   "B. 20",
   "C. 100",
   "D. 1024"
  ],
  "correctAnswer": "D",
  "explanation": "[M2] Số biên độ = 2<sup>10</sup> = 1024."
 },
 {
  "id": 31238,
  "type": "fill_blank",
  "content": "Mỗi cổng hai qubit có tỉ lệ lỗi 0,3%. Xác suất một mạch 1.000 cổng chạy không lỗi nào, (0,997)<sup>1000</sup>, vào khoảng bao nhiêu phần trăm? (Chỉ ghi số nguyên gần nhất)",
  "options": [],
  "correctAnswer": "5",
  "explanation": "[M3] (0,997)<sup>1000</sup> ≈ e<sup>−3</sup> ≈ 0,05, tức khoảng 5%. Lỗi tích lũy nhanh là lí do cần sửa lỗi lượng tử."
 },
 {
  "id": 31239,
  "type": "true_false",
  "content": "Xét các mệnh đề sau về máy tính lượng tử siêu dẫn:",
  "options": [],
  "propositions": [
   "Chip qubit siêu dẫn vận hành ở khoảng 15 mili-kelvin, lạnh hơn không gian liên sao.",
   "Heron r2 có 156 qubit và tỉ lệ lỗi cổng hai qubit khoảng 0,3%.",
   "Thêm qubit vật lí luôn tự động cho máy tính tin cậy hơn, không cần sửa lỗi.",
   "Sửa lỗi lượng tử mã hóa một qubit logic vào nhiều qubit vật lí."
  ],
  "correctAnswer": {
   "0": "true",
   "1": "true",
   "2": "false",
   "3": "true"
  },
  "explanation": "[M1] a) Đúng. b) Đúng. c) Sai, lỗi tích lũy theo số cổng và số qubit. d) Đúng."
 },
 {
  "id": 31240,
  "type": "drag_drop",
  "content": "Kéo thả các thẻ vào đúng trình tự một phép tính lượng tử: Đầu tiên [1] về trạng thái ban đầu; sau đó áp dụng [2] để tạo chồng chập, vướng víu và giao thoa; tiếp theo [3] để thu kết quả cổ điển; vì kết quả mang tính xác suất nên phép tính thường được [4] để thống kê.",
  "choices": [
   "khởi tạo các qubit",
   "chuỗi cổng lượng tử",
   "đo các qubit",
   "lặp lại nhiều lần"
  ],
  "correctAnswer": [
   "khởi tạo các qubit",
   "chuỗi cổng lượng tử",
   "đo các qubit",
   "lặp lại nhiều lần"
  ],
  "explanation": "[M2] Trình tự đúng: khởi tạo → cổng lượng tử → đo → lặp lại lấy thống kê."
 }
];
