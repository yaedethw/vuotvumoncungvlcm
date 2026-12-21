/* Danh mục toàn bộ thí nghiệm Hóa học & Vật lí cấp 3 — VLCM
   Mỗi thí nghiệm: chú thích đầy đủ + 1 tham số kéo thanh trượt + kết quả tính theo công thức.
   Animation vẽ bằng canvas theo 'kind', không dùng thư viện ngoài. */
(function () {
    function f(x, d) {
        if (d === undefined) d = 2;
        var s = Number(x).toFixed(d); if (s.indexOf('.') >= 0) s = s.replace(/0+$/, '').replace(/\.$/, ''); return s.replace('.', ',');
    }
    window.VLCM_LAB_CATALOG = [
        {id:'hoa10-pha-dung-dich',name:'Pha dung dịch NaCl có nồng độ xác định',subject:'Hóa học',grade:'10',kind:'beaker',apparatus:'Cân, cốc thủy tinh, bình định mức 250 mL, đũa thủy tinh.',principle:'Nồng độ mol C = n/V; khối lượng cần cân m = C·V·M (M NaCl = 58,5 g/mol).',steps:'Cân NaCl → hòa tan trong ít nước cất → chuyển vào bình định mức → thêm nước tới vạch 250 mL → lắc đều',observation:'Muối tan hết tạo dung dịch trong suốt, không màu.',safety:'Không dùng nước máy; đọc vạch định mức ngang tầm mắt.',param:{label:'Nồng độ cần pha',min:0.1,max:2,step:0.1,value:0.5,unit:'mol/L'},result:function(v){return `Cần cân <b>${f(v*0.25*58.5)} g NaCl</b> cho 250 mL dung dịch ${f(v,1)} mol/L.`;}},
        {id:'hoa10-chi-thi',name:'Nhận biết acid – base bằng chất chỉ thị',subject:'Hóa học',grade:'10',kind:'color',variants:[{id:'acid',label:'Dung dịch acid'},{id:'trung',label:'Trung tính'},{id:'base',label:'Dung dịch base'}],apparatus:'Ống nghiệm, quỳ tím, phenolphtalein, dung dịch HCl và NaOH loãng.',principle:'Quỳ tím hóa đỏ trong acid, hóa xanh trong base; phenolphtalein hóa hồng trong base.',steps:'Nhỏ dung dịch vào ống nghiệm → thêm vài giọt chỉ thị → quan sát màu',observation:'Acid làm quỳ đỏ, base làm quỳ xanh và phenolphtalein hồng.',safety:'HCl, NaOH gây ăn mòn; đeo kính bảo hộ.',param:{label:'pH của dung dịch',min:0,max:14,step:1,value:7,unit:''},result:function(v){return `pH = ${v}: dung dịch <b>${v<7?'có tính acid':v>7?'có tính base':'trung tính'}</b>, quỳ tím ${v<7?'hóa đỏ':v>7?'hóa xanh':'không đổi màu'}.`;}},
        {id:'hoa10-zn-hcl',name:'Kẽm tác dụng với acid hydrochloric',subject:'Hóa học',grade:'10',kind:'bubbles',apparatus:'Ống nghiệm, viên kẽm, dung dịch HCl 1M, que đóm.',principle:'Zn + 2HCl → ZnCl₂ + H₂↑; 1 mol Zn tạo 1 mol H₂ (24,79 L ở đkc).',steps:'Cho Zn vào ống nghiệm → rót HCl → quan sát bọt khí → đưa que đóm đang cháy tới miệng ống',observation:'Bọt khí sủi mạnh, kẽm tan dần; khí H₂ cháy với tiếng nổ nhỏ.',safety:'H₂ dễ cháy nổ; không dùng lượng lớn, tránh xa ngọn lửa khi thu khí.',param:{label:'Khối lượng Zn',min:0.65,max:6.5,step:0.65,value:1.3,unit:'g'},result:function(v){return `${f(v)} g Zn tạo <b>${f(v/65*24.79)} L H₂</b> ở điều kiện chuẩn.`;}},
        {id:'hoa10-dieu-che-o2',name:'Điều chế oxygen từ KMnO₄',subject:'Hóa học',grade:'10',kind:'bubbles',apparatus:'Ống nghiệm chịu nhiệt, KMnO₄, đèn cồn, chậu nước, ống dẫn khí.',principle:'2KMnO₄ →(t°) K₂MnO₄ + MnO₂ + O₂↑; 2 mol KMnO₄ tạo 1 mol O₂.',steps:'Cho KMnO₄ vào ống nghiệm → đun nóng → thu khí bằng cách đẩy nước → thử bằng que đóm còn tàn đỏ',observation:'Khí không màu thoát ra; que đóm bùng cháy trở lại.',safety:'Ống nghiệm nóng gây bỏng; rút ống dẫn khỏi nước trước khi tắt đèn.',param:{label:'Khối lượng KMnO₄',min:1.58,max:15.8,step:1.58,value:3.16,unit:'g'},result:function(v){return `${f(v)} g KMnO₄ tạo <b>${f(v/158/2*24.79)} L O₂</b> ở điều kiện chuẩn.`;}},
        {id:'hoa10-nhan-biet-halide',name:'Nhận biết ion Cl⁻, Br⁻, I⁻ bằng AgNO₃',subject:'Hóa học',grade:'10',kind:'beaker',variants:[{id:'cl',label:'Ion Cl⁻'},{id:'br',label:'Ion Br⁻'},{id:'i',label:'Ion I⁻'}],apparatus:'Ống nghiệm, dung dịch NaCl, NaBr, NaI, AgNO₃, HNO₃ loãng.',principle:'Ag⁺ + X⁻ → AgX↓: AgCl trắng, AgBr vàng nhạt, AgI vàng đậm.',steps:'Rót từng dung dịch muối vào ống nghiệm → nhỏ AgNO₃ → quan sát màu kết tủa',observation:'Kết tủa trắng (Cl⁻), vàng nhạt (Br⁻), vàng đậm (I⁻).',safety:'AgNO₃ làm đen da; tránh tiếp xúc trực tiếp.',param:{label:'Thể tích NaCl 0,1M',min:5,max:50,step:5,value:25,unit:'mL'},result:function(v){return `Kết tủa AgCl tạo thành: <b>${f(v/1000*0.1*143.5,3)} g</b>.`;}},
        {id:'hoa10-cl2-tay-mau',name:'Tính tẩy màu của nước chlorine',subject:'Hóa học',grade:'10',kind:'color',apparatus:'Bình chứa khí Cl₂, giấy màu ẩm, nước cất.',principle:'Cl₂ + H₂O ⇌ HCl + HClO; HClO có tính oxi hóa mạnh làm mất màu chất hữu cơ.',steps:'Đưa giấy màu ẩm vào bình Cl₂ → quan sát sau vài phút',observation:'Giấy màu nhạt dần rồi mất màu.',safety:'Cl₂ rất độc; chỉ làm trong tủ hút, lượng nhỏ.',param:{label:'Thời gian tiếp xúc',min:1,max:10,step:1,value:5,unit:'phút'},result:function(v){return `Sau ${v} phút, màu giấy <b>${v<3?'nhạt đi rõ rệt':'gần như mất hẳn'}</b> do HClO oxi hóa chất màu.`;}},
        {id:'hoa10-toc-do-nhiet-do',name:'Ảnh hưởng của nhiệt độ đến tốc độ phản ứng',subject:'Hóa học',grade:'10',kind:'beaker',apparatus:'Cốc thủy tinh, dung dịch Na₂S₂O₃, HCl loãng, nhiệt kế, đồng hồ bấm giờ.',principle:'Nhiệt độ tăng làm tăng số va chạm hiệu quả; thường tăng 10 °C tốc độ tăng khoảng 2–4 lần.',steps:'Trộn Na₂S₂O₃ với HCl ở các nhiệt độ khác nhau → bấm giờ đến khi dung dịch đục che mất dấu chữ thập',observation:'Nhiệt độ càng cao, dung dịch càng nhanh đục do lưu huỳnh kết tủa.',safety:'SO₂ sinh ra gây khó thở; làm nơi thoáng khí.',param:{label:'Nhiệt độ dung dịch',min:20,max:60,step:5,value:30,unit:'°C'},result:function(v){return `Ở ${v} °C, tốc độ phản ứng gấp khoảng <b>${f(Math.pow(2,(v-20)/10),1)} lần</b> so với 20 °C (quy tắc gần đúng).`;}},
        {id:'hoa11-can-bang-no2',name:'Cân bằng hóa học NO₂ ⇌ N₂O₄',subject:'Hóa học',grade:'11',kind:'gas',variants:[{id:'lanh',label:'❄️ Làm lạnh'},{id:'nong',label:'🔥 Đun nóng'}],apparatus:'Ống thủy tinh kín chứa NO₂, cốc nước đá, cốc nước nóng.',principle:'2NO₂ (nâu đỏ) ⇌ N₂O₄ (không màu); phản ứng thuận tỏa nhiệt nên làm lạnh cân bằng chuyển dịch sang phải.',steps:'Ngâm ống vào nước đá → quan sát màu → ngâm vào nước nóng → quan sát lại',observation:'Lạnh: màu nâu nhạt dần; nóng: màu nâu đậm trở lại.',safety:'NO₂ độc; ống phải kín, không mở nắp.',param:{label:'Nhiệt độ ống khí',min:0,max:80,step:10,value:20,unit:'°C'},result:function(v){return `Ở ${v} °C màu nâu <b>${v<20?'rất nhạt (nhiều N₂O₄)':v>50?'đậm (nhiều NO₂)':'trung bình'}</b>.`;}},
        {id:'hoa11-ph',name:'Đo pH của dung dịch acid mạnh',subject:'Hóa học',grade:'11',kind:'color',apparatus:'Máy đo pH hoặc giấy pH, dung dịch HCl các nồng độ.',principle:'pH = −log[H⁺]; pha loãng 10 lần thì pH tăng 1 đơn vị.',steps:'Nhúng giấy pH / điện cực vào dung dịch → đọc giá trị → pha loãng và đo lại',observation:'Nồng độ acid càng nhỏ, pH càng gần 7.',safety:'Rửa điện cực bằng nước cất sau mỗi lần đo.',param:{label:'Nồng độ HCl',min:0.001,max:0.1,step:0.001,value:0.01,unit:'mol/L'},result:function(v){return `pH = −log(${v}) = <b>${f(-Math.log10(v))}</b>.`;}},
        {id:'hoa11-chuan-do',name:'Chuẩn độ HCl bằng NaOH',subject:'Hóa học',grade:'11',kind:'beaker',variants:[{id:'chua',label:'Chưa tới điểm cuối'},{id:'qua',label:'Qua điểm cuối'}],apparatus:'Buret, bình tam giác, pipet 25 mL, phenolphtalein.',principle:'Tại điểm tương đương n(HCl) = n(NaOH); phenolphtalein chuyển hồng nhạt.',steps:'Pipet 25 mL HCl vào bình tam giác → thêm chỉ thị → nhỏ NaOH từ buret, lắc đều → dừng khi hồng nhạt bền',observation:'Dung dịch từ không màu chuyển hồng nhạt tại điểm cuối.',safety:'Đọc buret ngang tầm mắt; gần điểm cuối nhỏ từng giọt.',param:{label:'Thể tích NaOH 0,1M đã dùng',min:0,max:50,step:0.5,value:25,unit:'mL'},result:function(v){return `Nồng độ HCl tính được: <b>${f(v*0.1/25,3)} mol/L</b> (25 mL mẫu).`;}},
        {id:'hoa11-chung-cat',name:'Chưng cất tách hỗn hợp lỏng',subject:'Hóa học',grade:'11',kind:'flame',apparatus:'Bình cầu đáy tròn, ống sinh hàn, nhiệt kế, đèn cồn, giá đỡ và kẹp, bình hứng (bình tam giác), đá bọt.',principle:'Các chất lỏng có nhiệt độ sôi khác nhau: chất sôi thấp bay hơi trước, hơi qua ống sinh hàn ngưng tụ thành chất lỏng tinh khiết chảy vào bình hứng. Nước làm mát vào ở đầu dưới, ra ở đầu trên của sinh hàn để áo nước luôn đầy.',steps:'Cho hỗn hợp X + đá bọt vào bình cầu → lắp nhiệt kế bầu ngang miệng ống nhánh → đun sôi nhẹ → hơi ngưng tụ trong sinh hàn → hứng chất lỏng Y, giữ nhiệt kế ổn định ở nhiệt độ sôi của chất cần tách',observation:'Hỗn hợp sôi, hơi bay sang sinh hàn ngưng thành giọt chảy xuống bình hứng; nhiệt kế giữ nguyên ở nhiệt độ sôi của chất tinh khiết (vd ethanol 78,3 °C).',safety:'Đá bọt chống sôi bùng; không chưng cất cạn bình; chất dễ cháy phải đun cách thủy, xa ngọn lửa trực tiếp.',param:{label:'Nhiệt độ bình cầu',min:60,max:110,step:1,value:78,unit:'°C'},result:function(v){return v<78?'Ở '+v+' °C hỗn hợp <b>chưa sôi</b>, chưa có chất lỏng ngưng tụ ở bình hứng.':v<=82?'Ở '+v+' °C ethanol sôi (78,3 °C): <b>hơi ethanol ngưng tụ chảy vào bình hứng</b>, nhiệt kế giữ ổn định.':'Ở '+v+' °C đã quá nhiệt độ sôi của ethanol: <b>nước bắt đầu bay hơi lẫn vào</b>, chất hứng kém tinh khiết.';}},
        {id:'hoa11-nh3-hcl',name:'Ammonia tác dụng với hydrogen chloride',subject:'Hóa học',grade:'11',kind:'bubbles',apparatus:'Hai đũa thủy tinh, dung dịch NH₃ đặc, HCl đặc.',principle:'NH₃ + HCl → NH₄Cl; khói trắng là các hạt muối NH₄Cl rất nhỏ.',steps:'Nhúng hai đũa vào hai dung dịch → đưa lại gần nhau (không chạm) → quan sát',observation:'Khói trắng xuất hiện giữa hai đầu đũa.',safety:'NH₃ và HCl đặc bốc khói gây kích ứng; làm trong tủ hút.',param:{label:'Khoảng cách hai đũa',min:1,max:10,step:1,value:3,unit:'cm'},result:function(v){return `Ở khoảng cách ${v} cm, khói trắng NH₄Cl <b>${v<=5?'xuất hiện rõ':'khó quan sát, cần đưa gần hơn'}</b>.`;}},
        {id:'hoa11-hno3-cu',name:'Đồng tác dụng với nitric acid đặc',subject:'Hóa học',grade:'11',kind:'bubbles',apparatus:'Ống nghiệm, mảnh đồng, HNO₃ đặc, tủ hút.',principle:'Cu + 4HNO₃(đặc) → Cu(NO₃)₂ + 2NO₂↑ + 2H₂O.',steps:'Cho đồng vào ống nghiệm → rót HNO₃ đặc trong tủ hút → quan sát khí và màu dung dịch',observation:'Khí nâu đỏ NO₂ thoát ra, dung dịch chuyển xanh lam.',safety:'NO₂ rất độc; bắt buộc làm trong tủ hút.',param:{label:'Khối lượng Cu',min:0.64,max:6.4,step:0.64,value:1.28,unit:'g'},result:function(v){return `${f(v)} g Cu tạo <b>${f(v/64*2*24.79)} L NO₂</b> ở điều kiện chuẩn.`;}},
        {id:'hoa11-h2so4-duong',name:'Sulfuric acid đặc với đường',subject:'Hóa học',grade:'11',kind:'flame',apparatus:'Cốc thủy tinh, đường saccharose, H₂SO₄ đặc.',principle:'H₂SO₄ đặc hút nước mạnh, than hóa đường; một phần C bị oxi hóa tạo CO₂, SO₂ làm khối than phồng lên.',steps:'Cho đường vào cốc → rót H₂SO₄ đặc → quan sát',observation:'Đường chuyển đen, khối than phồng xốp dâng lên, tỏa nhiều nhiệt.',safety:'H₂SO₄ đặc cực kì ăn mòn; đeo kính, găng tay, không chạm vào cốc nóng.',param:{label:'Khối lượng đường',min:5,max:50,step:5,value:20,unit:'g'},result:function(v){return `${f(v)} g saccharose chứa khoảng <b>${f(v*144/342,1)} g carbon</b> bị than hóa.`;}},
        {id:'hoa11-so2-tay-mau',name:'Sulfur dioxide làm mất màu nước bromine',subject:'Hóa học',grade:'11',kind:'color',apparatus:'Ống nghiệm, nước bromine, khí SO₂.',principle:'SO₂ + Br₂ + 2H₂O → H₂SO₄ + 2HBr; SO₂ thể hiện tính khử.',steps:'Sục SO₂ vào nước bromine → quan sát màu',observation:'Nước bromine từ vàng cam mất màu dần.',safety:'SO₂, Br₂ độc và ăn mòn; làm trong tủ hút.',param:{label:'Thể tích nước Br₂ 0,01M',min:10,max:100,step:10,value:50,unit:'mL'},result:function(v){return `Cần <b>${f(v/1000*0.01*24.79*1000,1)} mL SO₂</b> ở đkc để làm mất màu hoàn toàn.`;}},
        {id:'hoa11-co2-voi',name:'Carbon dioxide với nước vôi trong',subject:'Hóa học',grade:'11',kind:'beaker',variants:[{id:'it',label:'Sục ít CO₂'},{id:'du',label:'Sục dư CO₂'}],apparatus:'Ống nghiệm, nước vôi trong Ca(OH)₂, ống dẫn khí CO₂.',principle:'CO₂ + Ca(OH)₂ → CaCO₃↓ + H₂O; dư CO₂ kết tủa tan thành Ca(HCO₃)₂.',steps:'Sục CO₂ từ từ vào nước vôi → quan sát đục → sục tiếp dư → quan sát trong lại',observation:'Nước vôi đục trắng, sục CO₂ dư thì trong trở lại.',safety:'Không sục quá mạnh làm bắn dung dịch kiềm.',param:{label:'Thể tích CO₂ (đkc)',min:0.1,max:2,step:0.1,value:0.5,unit:'L'},result:function(v){return `Lượng CaCO₃ tối đa tạo thành: <b>${f(v/24.79*100)} g</b> (nếu Ca(OH)₂ dư).`;}},
        {id:'hoa11-methane-chay',name:'Đốt cháy methane',subject:'Hóa học',grade:'11',kind:'flame',apparatus:'Bình chứa CH₄, que đóm, nước vôi trong.',principle:'CH₄ + 2O₂ → CO₂ + 2H₂O; sản phẩm làm đục nước vôi.',steps:'Đốt khí CH₄ ở đầu ống dẫn → úp cốc lạnh phía trên ngọn lửa → dẫn khí vào nước vôi',observation:'Ngọn lửa xanh nhạt, cốc đọng hơi nước, nước vôi đục.',safety:'CH₄ dễ cháy nổ khi trộn với không khí; kiểm tra rò rỉ.',param:{label:'Thể tích CH₄ (đkc)',min:0.5,max:5,step:0.5,value:1,unit:'L'},result:function(v){return `Đốt ${f(v,1)} L CH₄ cần <b>${f(v*2,1)} L O₂</b> và tạo ${f(v,1)} L CO₂ (cùng điều kiện).`;}},
        {id:'hoa11-ethene-br2',name:'Ethylene làm mất màu nước bromine',subject:'Hóa học',grade:'11',kind:'color',apparatus:'Ống nghiệm, nước bromine, khí C₂H₄.',principle:'C₂H₄ + Br₂ → C₂H₄Br₂ (phản ứng cộng vào liên kết đôi).',steps:'Sục C₂H₄ vào nước bromine → lắc nhẹ → quan sát',observation:'Nước bromine mất màu vàng cam.',safety:'Br₂ ăn mòn, độc; tránh hít hơi bromine.',param:{label:'Thể tích C₂H₄ (đkc)',min:0.1,max:1,step:0.1,value:0.25,unit:'L'},result:function(v){return `${f(v)} L C₂H₄ phản ứng vừa đủ với <b>${f(v/24.79*160)} g Br₂</b>.`;}},
        {id:'hoa11-ethyne-agno3',name:'Acetylene với AgNO₃/NH₃',subject:'Hóa học',grade:'11',kind:'beaker',apparatus:'Ống nghiệm, khí C₂H₂, dung dịch AgNO₃ trong NH₃.',principle:'C₂H₂ + 2AgNO₃ + 2NH₃ → Ag₂C₂↓ + 2NH₄NO₃ (alk-1-yne có phản ứng thế H đầu mạch).',steps:'Sục C₂H₂ vào dung dịch thuốc thử → quan sát kết tủa',observation:'Kết tủa vàng nhạt Ag₂C₂ xuất hiện.',safety:'Ag₂C₂ khô dễ nổ; hủy bằng acid loãng sau thí nghiệm, không để khô.',param:{label:'Thể tích C₂H₂ (đkc)',min:0.1,max:1,step:0.1,value:0.5,unit:'L'},result:function(v){return `Kết tủa Ag₂C₂ tạo thành: <b>${f(v/24.79*240)} g</b>.`;}},
        {id:'hoa11-phenol-br2',name:'Phenol tác dụng với nước bromine',subject:'Hóa học',grade:'11',kind:'beaker',apparatus:'Ống nghiệm, dung dịch phenol, nước bromine.',principle:'C₆H₅OH + 3Br₂ → C₆H₂Br₃OH↓ + 3HBr (thế vào vòng thơm hoạt hóa mạnh).',steps:'Nhỏ nước bromine vào dung dịch phenol → lắc → quan sát',observation:'Kết tủa trắng 2,4,6-tribromophenol xuất hiện.',safety:'Phenol độc, gây bỏng da; đeo găng tay.',param:{label:'Khối lượng phenol',min:0.47,max:4.7,step:0.47,value:0.94,unit:'g'},result:function(v){return `${f(v)} g phenol cần <b>${f(v/94*3*160)} g Br₂</b> và tạo ${f(v/94*331)} g kết tủa.`;}},
        {id:'hoa12-ester-hoa',name:'Phản ứng ester hóa',subject:'Hóa học',grade:'12',kind:'flame',apparatus:'Ống nghiệm, ethanol, acetic acid, H₂SO₄ đặc, đèn cồn, cốc nước lạnh.',principle:'CH₃COOH + C₂H₅OH ⇌ CH₃COOC₂H₅ + H₂O (xúc tác H₂SO₄ đặc, đun nóng).',steps:'Trộn acid + alcohol + vài giọt H₂SO₄ đặc → đun cách thủy → rót vào nước lạnh',observation:'Lớp chất lỏng nhẹ nổi trên mặt nước, mùi thơm trái cây.',safety:'H₂SO₄ đặc ăn mòn; đun cách thủy, không đun trực tiếp.',param:{label:'Thể tích ethanol',min:2,max:20,step:2,value:10,unit:'mL'},result:function(v){return `${v} mL ethanol (≈${f(v*0.789/46,3)} mol) tạo tối đa <b>${f(v*0.789/46*88,1)} g ethyl acetate</b> nếu hiệu suất 100%.`;}},
        {id:'hoa12-xa-phong',name:'Xà phòng hóa chất béo',subject:'Hóa học',grade:'12',kind:'beaker',apparatus:'Cốc thủy tinh, dầu ăn, dung dịch NaOH, bếp đun, NaCl bão hòa.',principle:'Chất béo + 3NaOH → glycerol + 3 muối sodium của acid béo (xà phòng).',steps:'Đun dầu với NaOH, khuấy đều → thêm NaCl bão hòa → lọc lấy xà phòng',observation:'Hỗn hợp sánh lại; xà phòng tách thành lớp rắn nổi lên.',safety:'NaOH nóng gây bỏng; khuấy tránh bắn.',param:{label:'Khối lượng dầu (tristearin)',min:8.9,max:89,step:8.9,value:17.8,unit:'g'},result:function(v){return `${f(v,1)} g tristearin cần <b>${f(v/890*3*40)} g NaOH</b> để xà phòng hóa hoàn toàn.`;}},
        {id:'hoa12-trang-bac',name:'Glucose tráng bạc (Tollens)',subject:'Hóa học',grade:'12',kind:'crystal',apparatus:'Ống nghiệm sạch, dung dịch glucose, thuốc thử Tollens, nồi nước ấm.',principle:'Aldehyde trong glucose khử Ag⁺ thành Ag kim loại bám thành ống nghiệm.',steps:'Trộn glucose với thuốc thử Tollens → ngâm nước ấm 60 °C → quan sát thành ống',observation:'Lớp bạc sáng bóng bám đều thành ống nghiệm.',safety:'Thuốc thử Tollens để lâu dễ nổ; pha mới và hủy ngay sau dùng.',param:{label:'Khối lượng glucose',min:0.9,max:9,step:0.9,value:1.8,unit:'g'},result:function(v){return `${f(v,1)} g glucose tạo tối đa <b>${f(v/180*2*108)} g Ag</b>.`;}},
        {id:'hoa12-tinh-bot-iot',name:'Tinh bột với iodine',subject:'Hóa học',grade:'12',kind:'color',variants:[{id:'thuong',label:'Nhiệt độ thường'},{id:'dun',label:'🔥 Đun nóng'},{id:'nguoi',label:'❄️ Để nguội'}],apparatus:'Ống nghiệm, hồ tinh bột, dung dịch iodine, đèn cồn.',principle:'Iodine chui vào xoắn amylose tạo phức màu xanh tím; đun nóng phức bị phá vỡ.',steps:'Nhỏ iodine vào hồ tinh bột → quan sát → đun nóng → để nguội',observation:'Xanh tím đậm; đun nóng mất màu, nguội màu trở lại.',safety:'Cẩn thận ống nghiệm nóng.',param:{label:'Nồng độ hồ tinh bột',min:0.1,max:2,step:0.1,value:1,unit:'g/100mL'},result:function(v){return `Ở nồng độ ${f(v,1)} g/100 mL, màu xanh tím <b>${v<0.3?'nhạt':'đậm và rõ'}</b>.`;}},
        {id:'hoa12-biuret',name:'Nhận biết protein bằng phản ứng biuret',subject:'Hóa học',grade:'12',kind:'color',apparatus:'Ống nghiệm, lòng trắng trứng, NaOH, CuSO₄ loãng.',principle:'Liên kết peptide tạo phức với Cu²⁺ trong môi trường kiềm cho màu tím.',steps:'Thêm NaOH vào dung dịch protein → nhỏ vài giọt CuSO₄ → lắc nhẹ',observation:'Dung dịch chuyển màu tím đặc trưng.',safety:'NaOH ăn mòn; không nhỏ thừa CuSO₄ gây màu xanh che mất màu tím.',param:{label:'Thể tích lòng trắng trứng',min:1,max:10,step:1,value:5,unit:'mL'},result:function(v){return `${v} mL lòng trắng trứng chứa khoảng <b>${f(v*0.11,2)} g protein</b> cho phản ứng màu tím.`;}},
        {id:'hoa12-na-nuoc',name:'Sodium tác dụng với nước',subject:'Hóa học',grade:'12',kind:'bubbles',apparatus:'Chậu nước, mẩu Na nhỏ, phenolphtalein, kẹp gắp.',principle:'2Na + 2H₂O → 2NaOH + H₂↑; phản ứng tỏa nhiệt mạnh.',steps:'Thả mẩu Na nhỏ vào chậu nước có phenolphtalein → quan sát',observation:'Na nóng chảy thành giọt tròn chạy trên mặt nước, sủi bọt, nước hóa hồng.',safety:'Na phản ứng dữ dội, dễ cháy; chỉ dùng mẩu rất nhỏ, đeo kính bảo hộ.',param:{label:'Khối lượng Na',min:0.23,max:2.3,step:0.23,value:0.46,unit:'g'},result:function(v){return `${f(v)} g Na tạo <b>${f(v/23/2*24.79)} L H₂</b> ở đkc và ${f(v/23*40)} g NaOH.`;}},
        {id:'hoa12-al-naoh',name:'Nhôm tác dụng với dung dịch NaOH',subject:'Hóa học',grade:'12',kind:'bubbles',apparatus:'Ống nghiệm, lá nhôm, dung dịch NaOH.',principle:'2Al + 2NaOH + 2H₂O → 2NaAlO₂ + 3H₂↑ (Al là kim loại lưỡng tính).',steps:'Cho lá Al vào NaOH → quan sát bọt khí và lá nhôm tan dần',observation:'Bọt khí H₂ thoát ra, nhôm tan tạo dung dịch trong.',safety:'H₂ dễ cháy; NaOH ăn mòn.',param:{label:'Khối lượng Al',min:0.27,max:2.7,step:0.27,value:0.54,unit:'g'},result:function(v){return `${f(v)} g Al tạo <b>${f(v/27*1.5*24.79)} L H₂</b> ở điều kiện chuẩn.`;}},
        {id:'hoa12-fe-cuso4',name:'Sắt đẩy đồng khỏi dung dịch CuSO₄',subject:'Hóa học',grade:'12',kind:'crystal',apparatus:'Cốc thủy tinh, đinh sắt sạch, dung dịch CuSO₄.',principle:'Fe + CuSO₄ → FeSO₄ + Cu; Fe hoạt động hóa học mạnh hơn Cu.',steps:'Ngâm đinh sắt vào CuSO₄ → quan sát sau 10–15 phút',observation:'Lớp đồng đỏ bám trên đinh, màu xanh lam của dung dịch nhạt dần.',safety:'Rửa tay sau thí nghiệm; muối đồng độc với thủy sinh.',param:{label:'Khối lượng Fe phản ứng',min:0.56,max:5.6,step:0.56,value:1.12,unit:'g'},result:function(v){return `${f(v)} g Fe đẩy ra <b>${f(v/56*64)} g Cu</b>.`;}},
        {id:'hoa12-dien-phan-cuso4',name:'Điện phân dung dịch CuSO₄',subject:'Hóa học',grade:'12',kind:'electrolysis',apparatus:'Bình điện phân, điện cực graphite, nguồn điện một chiều, dung dịch CuSO₄.',principle:'Cathode: Cu²⁺ + 2e⁻ → Cu; anode: 2H₂O → O₂ + 4H⁺ + 4e⁻.',steps:'Lắp mạch điện phân → đóng điện → quan sát hai điện cực',observation:'Đồng đỏ bám ở cathode, bọt khí O₂ ở anode, màu xanh nhạt dần.',safety:'Không để hai điện cực chạm nhau gây chập mạch.',param:{label:'Cường độ dòng điện',min:0.5,max:5,step:0.5,value:2,unit:'A'},result:function(v){return `Điện phân 30 phút với I = ${f(v,1)} A thu được <b>${f(v*1800/(2*96500)*64)} g Cu</b> (định luật Faraday).`;}},
        {id:'hoa12-pin-zn-cu',name:'Pin điện hóa Zn – Cu (Daniell)',subject:'Hóa học',grade:'12',kind:'circuit',apparatus:'Cốc ZnSO₄, cốc CuSO₄, lá Zn, lá Cu, cầu muối, vôn kế.',principle:'Zn bị oxi hóa ở anode, Cu²⁺ bị khử ở cathode; E°pin ≈ 1,10 V.',steps:'Nhúng lá Zn vào ZnSO₄, lá Cu vào CuSO₄ → nối cầu muối → đo hiệu điện thế',observation:'Vôn kế chỉ khoảng 1,1 V; lá Zn mòn dần, Cu bám thêm lên lá Cu.',safety:'Tránh đổ dung dịch muối kim loại ra môi trường.',param:{label:'Số pin mắc nối tiếp',min:1,max:5,step:1,value:1,unit:'pin'},result:function(v){return `${v} pin Daniell mắc nối tiếp cho hiệu điện thế khoảng <b>${f(v*1.1)} V</b>.`;}},
        {id:'hoa12-phuc-cu-nh3',name:'Tạo phức tetraamminecopper(II)',subject:'Hóa học',grade:'12',kind:'color',variants:[{id:'it',label:'Nhỏ ít NH₃'},{id:'du',label:'NH₃ dư'}],apparatus:'Ống nghiệm, dung dịch CuSO₄, dung dịch NH₃.',principle:'Cu²⁺ + 4NH₃ → [Cu(NH₃)₄]²⁺ màu xanh lam đậm; ít NH₃ tạo kết tủa Cu(OH)₂ trước.',steps:'Nhỏ NH₃ từ từ vào CuSO₄ → quan sát kết tủa → nhỏ dư NH₃',observation:'Kết tủa xanh nhạt xuất hiện rồi tan thành dung dịch xanh lam đậm.',safety:'NH₃ bốc hơi kích ứng; làm nơi thoáng khí.',param:{label:'Thể tích NH₃ 1M (cho 25 mL CuSO₄ 0,1M)',min:0,max:20,step:1,value:10,unit:'mL'},result:function(v){return `Cần tối thiểu <b>10 mL NH₃ 1M</b> để tạo phức hoàn toàn; bạn đang dùng ${v} mL → ${v<10?'chưa đủ, còn kết tủa':'đủ/dư, dung dịch xanh lam đậm'}.`;}},
        {id:'hoa12-cromat',name:'Cân bằng chromate – dichromate',subject:'Hóa học',grade:'12',kind:'color',variants:[{id:'base',label:'Thêm base: vàng'},{id:'acid',label:'Thêm acid: da cam'}],apparatus:'Ống nghiệm, dung dịch K₂CrO₄, HCl loãng, NaOH loãng.',principle:'2CrO₄²⁻ (vàng) + 2H⁺ ⇌ Cr₂O₇²⁻ (da cam) + H₂O.',steps:'Nhỏ acid vào dung dịch chromate → quan sát → nhỏ base trở lại',observation:'Acid: vàng → da cam; base: da cam → vàng.',safety:'Hợp chất Cr(VI) độc, gây ung thư; đeo găng tay, thu gom chất thải riêng.',param:{label:'pH dung dịch',min:1,max:13,step:1,value:7,unit:''},result:function(v){return `Ở pH = ${v}, dung dịch chủ yếu chứa <b>${v<6?'Cr₂O₇²⁻ màu da cam':'CrO₄²⁻ màu vàng'}</b>.`;}},
        {id:'hoa12-an-mon',name:'Ăn mòn điện hóa của sắt',subject:'Hóa học',grade:'12',kind:'beaker',variants:[{id:'nacl',label:'Môi trường NaCl'},{id:'nuoc',label:'Nước cất'}],apparatus:'Đĩa petri, đinh sắt, dung dịch NaCl, K₃[Fe(CN)₆], phenolphtalein.',principle:'Fe bị oxi hóa thành Fe²⁺ ở anode; O₂ bị khử tạo OH⁻ ở cathode trong môi trường điện li.',steps:'Đặt đinh sắt trong agar chứa NaCl + chất chỉ thị → quan sát sau vài phút',observation:'Vùng xanh đậm (Fe²⁺) quanh thân đinh, vùng hồng (OH⁻) ở đầu/mũi đinh.',safety:'Rửa tay sau khi tiếp xúc muối sắt.',param:{label:'Nồng độ NaCl',min:0.1,max:3,step:0.1,value:1,unit:'%'},result:function(v){return `Nồng độ NaCl ${f(v,1)}%: ăn mòn <b>${v<0.5?'chậm':v<2?'rõ rệt':'rất nhanh'}</b> do độ dẫn điện của môi trường tăng.`;}},
        {id:'hoa12-nhiet-phan-caco3',name:'Nhiệt phân calcium carbonate',subject:'Hóa học',grade:'12',kind:'flame',apparatus:'Ống nghiệm chịu nhiệt, CaCO₃, đèn cồn, nước vôi trong.',principle:'CaCO₃ →(t° cao) CaO + CO₂↑.',steps:'Đun mạnh CaCO₃ → dẫn khí vào nước vôi trong',observation:'Nước vôi đục do CO₂; chất rắn còn lại là CaO.',safety:'CaO + nước tỏa nhiệt, gây bỏng; ống nghiệm rất nóng.',param:{label:'Khối lượng CaCO₃',min:1,max:10,step:1,value:5,unit:'g'},result:function(v){return `Nung ${f(v,1)} g CaCO₃ thu được <b>${f(v*56/100)} g CaO</b> và ${f(v/100*24.79)} L CO₂ ở đkc.`;}},
        {id:'li10-roi-tu-do',name:'Đo gia tốc rơi tự do',subject:'Vật lí',grade:'10',kind:'drop',apparatus:'Giá đỡ, vật rơi, cổng quang điện, đồng hồ đo thời gian.',principle:'Vật rơi tự do: h = ½gt² nên g = 2h/t² ≈ 9,8 m/s².',steps:'Thả vật từ độ cao h → đo thời gian rơi → tính g → lặp lại nhiều lần lấy trung bình',observation:'Thời gian rơi tăng theo căn bậc hai của độ cao.',safety:'Đệm xốp dưới điểm rơi, tránh vật rơi vào chân.',param:{label:'Độ cao thả vật',min:0.2,max:2,step:0.1,value:1,unit:'m'},result:function(v){return `Thời gian rơi lí thuyết: <b>${f(Math.sqrt(2*v/9.8),3)} s</b>; vận tốc chạm đất ${f(Math.sqrt(2*9.8*v),1)} m/s.`;}},
        {id:'li10-thang-deu',name:'Chuyển động thẳng đều trên máng nghiêng nhẹ',subject:'Vật lí',grade:'10',kind:'wave',apparatus:'Máng khí / xe lăn, thước, đồng hồ bấm giờ.',principle:'Chuyển động thẳng đều: v = s/t không đổi theo thời gian.',steps:'Đẩy xe nhẹ → đo quãng đường trong các khoảng thời gian bằng nhau',observation:'Quãng đường đi được trong mỗi giây gần bằng nhau.',safety:'Giữ máng sạch để giảm ma sát.',param:{label:'Quãng đường xe đi',min:0.5,max:5,step:0.5,value:2,unit:'m'},result:function(v){return `Nếu xe đi ${f(v,1)} m trong 4 s thì vận tốc <b>${f(v/4)} m/s</b>.`;}},
        {id:'li10-nem-ngang',name:'Chuyển động ném ngang',subject:'Vật lí',grade:'10',kind:'drop',apparatus:'Máng cong, viên bi, giấy than, thước đo.',principle:'Ném ngang: tầm xa L = v₀√(2h/g); thời gian rơi chỉ phụ thuộc độ cao.',steps:'Cho bi lăn khỏi máng ở độ cao h → đánh dấu điểm chạm đất → đo tầm xa',observation:'Bi vẽ quỹ đạo parabol, chạm đất cách chân máng một khoảng L.',safety:'Chắn khu vực bi rơi.',param:{label:'Độ cao ném (v₀ = 2 m/s)',min:0.2,max:2,step:0.1,value:0.8,unit:'m'},result:function(v){return `Tầm xa dự đoán: <b>${f(2*Math.sqrt(2*v/9.8))} m</b>, thời gian rơi ${f(Math.sqrt(2*v/9.8),3)} s.`;}},
        {id:'li10-ma-sat',name:'Đo hệ số ma sát trượt',subject:'Vật lí',grade:'10',kind:'spring',apparatus:'Khối gỗ, lực kế, mặt phẳng ngang, quả cân.',principle:'Khi kéo đều: F = F_ms = μN = μmg nên μ = F/(mg).',steps:'Kéo khối gỗ trượt đều bằng lực kế → đọc lực → thêm quả cân và lặp lại',observation:'Lực kéo tỉ lệ với trọng lượng của khối gỗ.',safety:'Kéo ngang, đều tay để số chỉ ổn định.',param:{label:'Lực kéo đo được (m = 0,5 kg)',min:0.5,max:5,step:0.1,value:1.5,unit:'N'},result:function(v){return `Hệ số ma sát μ = ${f(v,1)}/(0,5·9,8) = <b>${f(v/4.9,3)}</b>.`;}},
        {id:'li10-hooke',name:'Định luật Hooke của lò xo',subject:'Vật lí',grade:'10',kind:'spring',apparatus:'Giá đỡ, lò xo, quả cân, thước thẳng.',principle:'Trong giới hạn đàn hồi: F = k|Δl|.',steps:'Treo quả cân tăng dần → đo độ dãn → vẽ đồ thị F–Δl',observation:'Độ dãn tỉ lệ thuận với lực treo.',safety:'Không treo quá nặng làm lò xo biến dạng vĩnh viễn.',param:{label:'Khối lượng treo (k = 50 N/m)',min:0.1,max:1,step:0.1,value:0.4,unit:'kg'},result:function(v){return `Độ dãn Δl = mg/k = <b>${f(v*9.8/50*100,1)} cm</b>.`;}},
        {id:'li10-hop-luc',name:'Tổng hợp hai lực đồng quy',subject:'Vật lí',grade:'10',kind:'magnet',apparatus:'Bảng lực, hai lực kế, dây treo, thước đo góc.',principle:'Hợp lực tuân theo quy tắc hình bình hành: F² = F₁² + F₂² + 2F₁F₂cosα.',steps:'Kéo hai lực kế theo hai phương → ghi độ lớn và góc → dựng hình bình hành',observation:'Hợp lực là đường chéo hình bình hành dựng từ hai lực thành phần.',safety:'Kéo nhẹ nhàng, tránh tuột dây.',param:{label:'Góc giữa hai lực (F₁ = F₂ = 3 N)',min:0,max:180,step:10,value:60,unit:'°'},result:function(v){return `Hợp lực F = <b>${f(Math.sqrt(18+18*Math.cos(v*Math.PI/180)))} N</b>.`;}},
        {id:'li10-moment',name:'Moment lực và cân bằng đòn bẩy',subject:'Vật lí',grade:'10',kind:'pendulum',apparatus:'Thanh đòn bẩy, quả cân, thước đo cánh tay đòn.',principle:'Cân bằng khi tổng moment theo chiều kim đồng hồ bằng ngược chiều: F₁d₁ = F₂d₂.',steps:'Treo quả cân hai bên điểm tựa → dịch chuyển đến khi thanh cân bằng → đo cánh tay đòn',observation:'Bên nặng hơn phải đặt gần điểm tựa hơn.',safety:'Cố định điểm tựa chắc chắn.',param:{label:'Cánh tay đòn bên trái (F₁ = 2 N, F₂ = 4 N)',min:10,max:50,step:5,value:30,unit:'cm'},result:function(v){return `Để cân bằng, quả 4 N đặt cách điểm tựa <b>${f(2*v/4,1)} cm</b>.`;}},
        {id:'li10-dong-luong',name:'Bảo toàn động lượng trong va chạm',subject:'Vật lí',grade:'10',kind:'wave',apparatus:'Máng khí, hai xe lăn, cổng quang điện.',principle:'Trong hệ kín, tổng động lượng trước và sau va chạm bằng nhau: m₁v₁ + m₂v₂ = (m₁+m₂)v (va chạm mềm).',steps:'Cho xe 1 chuyển động đâm vào xe 2 đứng yên, dính vào nhau → đo vận tốc sau va chạm',observation:'Hai xe chuyển động cùng nhau với vận tốc nhỏ hơn ban đầu.',safety:'Đệm cuối máng tránh xe văng ra.',param:{label:'Vận tốc xe 1 (m₁ = m₂ = 0,5 kg)',min:0.2,max:2,step:0.1,value:1,unit:'m/s'},result:function(v){return `Vận tốc sau va chạm mềm: <b>${f(v/2)} m/s</b>.`;}},
        {id:'li10-cong-suat',name:'Đo công suất của người chạy cầu thang',subject:'Vật lí',grade:'10',kind:'drop',apparatus:'Cầu thang, thước đo chiều cao, đồng hồ bấm giờ, cân.',principle:'Công suất P = A/t = mgh/t.',steps:'Cân khối lượng → đo chiều cao cầu thang → bấm giờ chạy lên → tính P',observation:'Người chạy càng nhanh, công suất càng lớn.',safety:'Khởi động kĩ, bám tay vịn, không chen lấn.',param:{label:'Thời gian chạy (m = 50 kg, h = 3 m)',min:2,max:10,step:0.5,value:5,unit:'s'},result:function(v){return `Công suất trung bình: <b>${f(50*9.8*3/v,0)} W</b>.`;}},
        {id:'li10-rong-roc',name:'Hiệu suất của ròng rọc / mặt phẳng nghiêng',subject:'Vật lí',grade:'10',kind:'spring',apparatus:'Mặt phẳng nghiêng, vật nặng, lực kế, thước.',principle:'Hiệu suất H = A_có ích/A_toàn phần = Ph/(F·l).',steps:'Kéo vật lên mặt phẳng nghiêng bằng lực kế → đo F, l, h → tính hiệu suất',observation:'Lực kéo nhỏ hơn trọng lượng nhưng quãng đường kéo dài hơn; H < 100% do ma sát.',safety:'Cố định mặt phẳng nghiêng không trượt.',param:{label:'Lực kéo (P = 10 N, h = 0,3 m, l = 1 m)',min:2,max:10,step:0.5,value:4,unit:'N'},result:function(v){return `Hiệu suất H = 10·0,3/(${f(v,1)}·1) = <b>${f(300/v,0)}%</b>.`;}},
        {id:'li11-lo-xo-dao-dong',name:'Dao động của con lắc lò xo',subject:'Vật lí',grade:'11',kind:'spring',apparatus:'Lò xo, quả nặng, giá đỡ, đồng hồ bấm giờ.',principle:'Chu kì T = 2π√(m/k), không phụ thuộc biên độ (dao động nhỏ).',steps:'Kéo quả nặng lệch khỏi vị trí cân bằng → thả → đo thời gian 10 dao động',observation:'Vật dao động quanh vị trí cân bằng, chu kì tăng khi khối lượng tăng.',safety:'Tránh lò xo bật vào mặt khi tháo lắp.',param:{label:'Khối lượng vật (k = 40 N/m)',min:0.1,max:1,step:0.05,value:0.4,unit:'kg'},result:function(v){return `Chu kì T = 2π√(${f(v)}/40) = <b>${f(2*Math.PI*Math.sqrt(v/40))} s</b>.`;}},
        {id:'li11-con-lac-don',name:'Chu kì con lắc đơn',subject:'Vật lí',grade:'11',kind:'pendulum',apparatus:'Dây treo, quả nặng, giá đỡ, thước, đồng hồ bấm giờ.',principle:'T = 2π√(L/g); đo T suy ra g = 4π²L/T².',steps:'Treo con lắc dài L → lệch góc nhỏ rồi thả → đo thời gian 20 dao động',observation:'Chu kì tăng theo căn bậc hai chiều dài dây.',safety:'Góc lệch ban đầu nhỏ hơn 10°.',param:{label:'Chiều dài dây',min:0.2,max:2,step:0.1,value:1,unit:'m'},result:function(v){return `Chu kì T = <b>${f(2*Math.PI*Math.sqrt(v/9.8))} s</b>.`;}},
        {id:'li11-song-dung',name:'Sóng dừng trên dây',subject:'Vật lí',grade:'11',kind:'wave',apparatus:'Dây đàn hồi, máy phát tần số, thước.',principle:'Sóng dừng khi L = kλ/2 (hai đầu cố định); bụng sóng dao động mạnh, nút đứng yên.',steps:'Bật máy phát → tăng dần tần số đến khi xuất hiện bụng/nút rõ → đếm số bụng',observation:'Dây rung thành các múi sóng cố định vị trí.',safety:'Không chạm vào dây khi đang rung mạnh.',param:{label:'Tần số (dây dài 1 m, v = 40 m/s)',min:10,max:100,step:5,value:40,unit:'Hz'},result:function(v){return `Bước sóng λ = v/f = <b>${f(40/v)} m</b>; số bụng sóng k = 2L/λ = ${f(2*v/40,0)}.`;}},
        {id:'li11-song-am',name:'Đo tốc độ truyền âm bằng ống cộng hưởng',subject:'Vật lí',grade:'11',kind:'wave',apparatus:'Ống cộng hưởng, âm thoa, thước, bình nước.',principle:'Cộng hưởng khi cột khí dài λ/4, 3λ/4...; v = λf ≈ 343 m/s ở 20 °C.',steps:'Gõ âm thoa đặt miệng ống → hạ mực nước đến khi nghe to nhất → đo chiều dài cột khí',observation:'Âm thanh to rõ tại các vị trí cộng hưởng.',safety:'Gõ âm thoa nhẹ, tránh làm vỡ ống thủy tinh.',param:{label:'Tần số âm thoa',min:256,max:1024,step:64,value:440,unit:'Hz'},result:function(v){return `Bước sóng λ = 343/${v} = <b>${f(343/v,3)} m</b>; cột khí cộng hưởng đầu tiên dài ${f(343/v/4*100,1)} cm.`;}},
        {id:'li11-tu-dien',name:'Tụ điện và điện dung',subject:'Vật lí',grade:'11',kind:'circuit',apparatus:'Tụ điện, nguồn, vôn kế, điện kế / cảm biến điện tích.',principle:'Điện dung C = Q/U; năng lượng W = ½CU².',steps:'Nạp điện cho tụ ở các hiệu điện thế khác nhau → đo điện tích → vẽ đồ thị Q–U',observation:'Điện tích tỉ lệ thuận với hiệu điện thế.',safety:'Xả điện tụ trước khi tháo mạch.',param:{label:'Hiệu điện thế nạp (C = 100 µF)',min:1,max:12,step:1,value:6,unit:'V'},result:function(v){return `Điện tích Q = CU = <b>${f(100*v,0)} µC</b>; năng lượng W = ${f(0.5*100e-6*v*v*1000,2)} mJ.`;}},
        {id:'li11-ohm',name:'Định luật Ohm',subject:'Vật lí',grade:'11',kind:'circuit',apparatus:'Nguồn, điện trở, ampe kế, vôn kế, biến trở.',principle:'I = U/R; đồ thị I–U là đường thẳng qua gốc tọa độ.',steps:'Thay đổi U bằng biến trở → ghi cặp giá trị U, I → vẽ đồ thị',observation:'Cường độ dòng điện tỉ lệ thuận với hiệu điện thế.',safety:'Không vượt quá giới hạn đo của ampe kế.',param:{label:'Hiệu điện thế (R = 10 Ω)',min:1,max:12,step:1,value:6,unit:'V'},result:function(v){return `Cường độ dòng điện I = ${v}/10 = <b>${f(v/10)} A</b>.`;}},
        {id:'li11-mac-noi-tiep',name:'Điện trở mắc nối tiếp và song song',subject:'Vật lí',grade:'11',kind:'circuit',variants:[{id:'nt',label:'Mắc nối tiếp'},{id:'ss',label:'Mắc song song'}],apparatus:'Hai điện trở 10 Ω và 20 Ω, nguồn, ampe kế, vôn kế.',principle:'Nối tiếp: R = R₁+R₂; song song: 1/R = 1/R₁+1/R₂.',steps:'Mắc nối tiếp đo R tương đương → mắc song song đo lại → so sánh lí thuyết',observation:'Nối tiếp điện trở lớn hơn từng cái; song song nhỏ hơn điện trở nhỏ nhất.',safety:'Kiểm tra mạch trước khi đóng điện.',param:{label:'Hiệu điện thế nguồn',min:2,max:12,step:1,value:6,unit:'V'},result:function(v){return `Nối tiếp: I = <b>${f(v/30,3)} A</b>; song song: I = <b>${f(v/(20/3),3)} A</b> (R₁=10 Ω, R₂=20 Ω).`;}},
        {id:'li11-cong-suat-dien',name:'Công suất và điện năng tiêu thụ',subject:'Vật lí',grade:'11',kind:'circuit',apparatus:'Bóng đèn, nguồn, ampe kế, vôn kế, đồng hồ.',principle:'P = UI; điện năng A = Pt (1 kWh = 3,6·10⁶ J).',steps:'Mắc đèn với ampe kế nối tiếp, vôn kế song song → đọc U, I → tính P',observation:'Đèn sáng mạnh hơn khi công suất lớn hơn.',safety:'Không chạm vào bóng đèn nóng.',param:{label:'Thời gian thắp đèn (P = 60 W)',min:0.5,max:10,step:0.5,value:2,unit:'giờ'},result:function(v){return `Điện năng tiêu thụ: <b>${f(60*v/1000,3)} kWh</b>.`;}},
        {id:'li11-tu-truong-day',name:'Từ trường của dòng điện thẳng (thí nghiệm Oersted)',subject:'Vật lí',grade:'11',kind:'magnet',apparatus:'Dây dẫn thẳng, kim nam châm, nguồn điện, biến trở.',principle:'Dòng điện sinh ra từ trường; đường sức là các đường tròn quanh dây, chiều theo quy tắc nắm tay phải.',steps:'Đặt kim nam châm dưới dây song song → đóng điện → quan sát kim lệch',observation:'Kim nam châm lệch khỏi hướng Bắc – Nam khi có dòng điện.',safety:'Dòng điện lớn làm dây nóng; đóng điện trong thời gian ngắn.',param:{label:'Cường độ dòng điện',min:1,max:10,step:1,value:5,unit:'A'},result:function(v){return `Cảm ứng từ cách dây 2 cm: B = 2·10⁻⁷·I/r = <b>${f(2e-7*v/0.02*1e6,0)} µT</b>.`;}},
        {id:'li11-luc-tu',name:'Lực từ tác dụng lên dây dẫn mang dòng điện',subject:'Vật lí',grade:'11',kind:'magnet',apparatus:'Nam châm chữ U, dây dẫn treo, nguồn điện.',principle:'F = BIl·sinα; chiều lực theo quy tắc bàn tay trái.',steps:'Đặt dây giữa hai cực nam châm → cho dòng điện chạy → quan sát dây bị đẩy',observation:'Dây lệch về một phía; đảo chiều dòng điện thì lệch ngược lại.',safety:'Cố định nam châm chắc chắn.',param:{label:'Cường độ dòng điện (B = 0,1 T, l = 0,1 m)',min:1,max:10,step:1,value:4,unit:'A'},result:function(v){return `Lực từ F = BIl = <b>${f(0.1*v*0.1,3)} N</b> (dây vuông góc đường sức).`;}},
        {id:'li11-cam-ung',name:'Hiện tượng cảm ứng điện từ',subject:'Vật lí',grade:'11',kind:'magnet',apparatus:'Cuộn dây, nam châm thẳng, điện kế nhạy.',principle:'Dòng điện cảm ứng xuất hiện khi từ thông qua cuộn dây biến thiên (định luật Faraday).',steps:'Đưa nam châm vào / rút ra khỏi cuộn dây → quan sát kim điện kế',observation:'Kim lệch khi nam châm chuyển động, đứng yên khi nam châm đứng yên; đưa nhanh lệch mạnh hơn.',safety:'Không để nam châm va đập làm hỏng cuộn dây.',param:{label:'Thời gian đưa nam châm vào',min:0.1,max:2,step:0.1,value:0.5,unit:'s'},result:function(v){return `Đưa vào trong ${f(v,1)} s: suất điện động cảm ứng <b>${v<0.5?'lớn, kim lệch mạnh':'nhỏ hơn, kim lệch yếu'}</b> (tỉ lệ nghịch với thời gian).`;}},
        {id:'li11-khuc-xa',name:'Khúc xạ ánh sáng qua bản thủy tinh',subject:'Vật lí',grade:'11',kind:'lens',apparatus:'Bản thủy tinh bán trụ, nguồn sáng, thước đo góc.',principle:'Định luật Snell: n₁sin i = n₂sin r.',steps:'Chiếu tia sáng tới mặt phẳng với các góc tới khác nhau → đo góc khúc xạ',observation:'Tia sáng gãy khúc tại mặt phân cách, lệch về phía pháp tuyến khi vào thủy tinh.',safety:'Không nhìn trực tiếp vào nguồn laser.',param:{label:'Góc tới i (n thủy tinh = 1,5)',min:0,max:80,step:5,value:45,unit:'°'},result:function(v){return `Góc khúc xạ r = arcsin(sin${v}°/1,5) = <b>${f(Math.asin(Math.sin(v*Math.PI/180)/1.5)*180/Math.PI,1)}°</b>.`;}},
        {id:'li11-thau-kinh',name:'Ảnh qua thấu kính hội tụ',subject:'Vật lí',grade:'11',kind:'lens',apparatus:'Thấu kính hội tụ f = 10 cm, vật sáng, màn, thước quang học.',principle:'1/f = 1/d + 1/d\'; độ phóng đại k = −d\'/d.',steps:'Đặt vật ở các khoảng cách d khác nhau → dịch màn đến khi ảnh rõ → đo d\'',observation:'Vật ngoài tiêu cự cho ảnh thật ngược chiều; càng gần tiêu điểm ảnh càng lớn và xa.',safety:'Cầm thấu kính ở mép, tránh xước mặt kính.',param:{label:'Khoảng cách vật d (f = 10 cm)',min:12,max:50,step:2,value:20,unit:'cm'},result:function(v){return `Khoảng cách ảnh d' = <b>${f(10*v/(v-10),1)} cm</b>; độ phóng đại |k| = ${f(10/(v-10))}.`;}},
        {id:'li11-lang-kinh',name:'Tán sắc ánh sáng qua lăng kính',subject:'Vật lí',grade:'11',kind:'lens',apparatus:'Lăng kính thủy tinh, nguồn sáng trắng, màn hứng.',principle:'Chiết suất phụ thuộc màu sắc: tia tím lệch nhiều nhất, tia đỏ ít nhất.',steps:'Chiếu chùm sáng trắng hẹp qua lăng kính → hứng quang phổ trên màn',observation:'Dải màu liên tục đỏ – cam – vàng – lục – lam – chàm – tím.',safety:'Làm trong phòng tối để thấy rõ quang phổ.',param:{label:'Góc chiết quang lăng kính',min:30,max:70,step:5,value:60,unit:'°'},result:function(v){return `Góc lệch cực tiểu tăng theo góc chiết quang; ở ${v}° quang phổ <b>${v<45?'hẹp, các màu sát nhau':'trải rộng, tách màu rõ'}</b>.`;}},
        {id:'li12-boyle',name:'Định luật Boyle (đẳng nhiệt)',subject:'Vật lí',grade:'12',kind:'gas',apparatus:'Xi lanh kín có pít-tông, áp kế, thước đo thể tích.',principle:'Ở nhiệt độ không đổi: pV = hằng số.',steps:'Nén khí từ từ, ghi p và V ở nhiều vị trí → kiểm tra tích pV',observation:'Thể tích giảm thì áp suất tăng, tích pV gần không đổi.',safety:'Nén chậm để nhiệt độ không đổi; không nén quá giới hạn áp kế.',param:{label:'Thể tích khí (p₁ = 1 atm, V₁ = 60 mL)',min:20,max:60,step:5,value:30,unit:'mL'},result:function(v){return `Áp suất p = 1·60/${v} = <b>${f(60/v)} atm</b>.`;}},
        {id:'li12-charles',name:'Định luật Charles (đẳng áp)',subject:'Vật lí',grade:'12',kind:'gas',apparatus:'Ống thủy tinh chứa khí, nhiệt kế, chậu nước nóng, thước.',principle:'Ở áp suất không đổi: V/T = hằng số (T tính bằng Kelvin).',steps:'Đun nóng khí từ từ → ghi V và T → vẽ đồ thị V–T',observation:'Thể tích tăng tỉ lệ với nhiệt độ tuyệt đối.',safety:'Cẩn thận nước nóng gây bỏng.',param:{label:'Nhiệt độ khí (V₁ = 100 mL ở 300 K)',min:300,max:450,step:10,value:360,unit:'K'},result:function(v){return `Thể tích V = 100·${v}/300 = <b>${f(100*v/300,1)} mL</b>.`;}},
        {id:'li12-nhiet-dung',name:'Đo nhiệt dung riêng của nước / kim loại',subject:'Vật lí',grade:'12',kind:'flame',apparatus:'Nhiệt lượng kế, cân, nhiệt kế, miếng kim loại, bếp đun.',principle:'Nhiệt lượng thu vào bằng nhiệt lượng tỏa ra: m₁c₁Δt₁ = m₂c₂Δt₂.',steps:'Đun nóng kim loại → thả vào nước trong nhiệt lượng kế → đo nhiệt độ cân bằng',observation:'Nhiệt độ nước tăng, kim loại nguội dần đến cân bằng nhiệt.',safety:'Gắp kim loại nóng bằng kẹp, không dùng tay.',param:{label:'Khối lượng nước (nhiệt lượng thu 4200 J)',min:50,max:500,step:50,value:200,unit:'g'},result:function(v){return `Độ tăng nhiệt độ của nước: Δt = 4200/(${f(v/1000,2)}·4200) = <b>${f(4200/(v/1000*4200),1)} °C</b>.`;}},
        {id:'li12-nong-chay',name:'Nhiệt nóng chảy của nước đá',subject:'Vật lí',grade:'12',kind:'beaker',apparatus:'Nhiệt lượng kế, nước đá, cân, nhiệt kế, nguồn nhiệt.',principle:'Nhiệt lượng nóng chảy Q = λm (λ của nước đá ≈ 3,4·10⁵ J/kg).',steps:'Cấp nhiệt đều cho nước đá 0 °C → đo khối lượng đá tan theo thời gian',observation:'Nhiệt độ giữ nguyên 0 °C trong suốt quá trình nóng chảy.',safety:'Lau khô đá trước khi cân để giảm sai số.',param:{label:'Khối lượng nước đá tan',min:10,max:200,step:10,value:50,unit:'g'},result:function(v){return `Nhiệt lượng cần cung cấp: Q = <b>${f(v/1000*3.4e5,0)} J</b>.`;}},
        {id:'li12-rlc',name:'Cộng hưởng điện trong mạch RLC nối tiếp',subject:'Vật lí',grade:'12',kind:'circuit',apparatus:'Cuộn cảm, tụ điện, điện trở, máy phát tần số, ampe kế.',principle:'Cộng hưởng khi f = 1/(2π√LC); khi đó I cực đại, Z = R.',steps:'Thay đổi tần số nguồn → ghi I → tìm tần số cho I lớn nhất',observation:'Cường độ dòng điện đạt cực đại tại tần số cộng hưởng.',safety:'Không tăng điện áp quá giới hạn tụ điện.',param:{label:'Điện dung (L = 0,1 H)',min:1,max:100,step:1,value:10,unit:'µF'},result:function(v){return `Tần số cộng hưởng f = <b>${f(1/(2*Math.PI*Math.sqrt(0.1*v*1e-6)),0)} Hz</b>.`;}},
        {id:'li12-bien-ap',name:'Máy biến áp',subject:'Vật lí',grade:'12',kind:'circuit',apparatus:'Máy biến áp thí nghiệm, nguồn xoay chiều, hai vôn kế.',principle:'U₂/U₁ = N₂/N₁ (máy biến áp lí tưởng).',steps:'Cấp điện áp xoay chiều vào cuộn sơ cấp → đo U₁, U₂ → thay đổi số vòng dây',observation:'Tăng số vòng thứ cấp thì điện áp thứ cấp tăng tỉ lệ.',safety:'Chỉ dùng điện áp thấp của phòng thí nghiệm, không nối điện lưới trực tiếp.',param:{label:'Số vòng cuộn thứ cấp (N₁ = 200, U₁ = 12 V)',min:100,max:1000,step:100,value:400,unit:'vòng'},result:function(v){return `Điện áp thứ cấp U₂ = 12·${v}/200 = <b>${f(12*v/200,1)} V</b>.`;}},
        {id:'li12-giao-thoa',name:'Giao thoa ánh sáng Young',subject:'Vật lí',grade:'12',kind:'wave',apparatus:'Nguồn laser, khe Young, màn hứng, thước.',principle:'Khoảng vân i = λD/a; vân sáng cách đều nhau.',steps:'Chiếu laser qua hai khe hẹp → hứng hệ vân trên màn → đo khoảng vân',observation:'Vân sáng – tối xen kẽ đều đặn, vân trung tâm sáng nhất.',safety:'Tuyệt đối không nhìn trực tiếp vào tia laser.',param:{label:'Khoảng cách màn D (λ = 650 nm, a = 0,5 mm)',min:0.5,max:3,step:0.1,value:1.5,unit:'m'},result:function(v){return `Khoảng vân i = λD/a = <b>${f(650e-9*v/0.5e-3*1000)} mm</b>.`;}},
        {id:'li12-quang-dien',name:'Hiện tượng quang điện',subject:'Vật lí',grade:'12',kind:'circuit',apparatus:'Tế bào quang điện, đèn UV, nguồn, điện kế.',principle:'Electron bật ra khi hf ≥ A (công thoát); tăng cường độ sáng làm tăng dòng quang điện bão hòa.',steps:'Chiếu UV vào cathode → đo dòng quang điện → chắn sáng / đổi bước sóng',observation:'Có dòng điện khi chiếu sáng đủ ngắn bước sóng; tắt sáng dòng mất ngay.',safety:'UV gây hại mắt và da; che chắn nguồn UV.',param:{label:'Bước sóng ánh sáng (A = 2,3 eV)',min:300,max:700,step:10,value:400,unit:'nm'},result:function(v){return `Năng lượng photon E = 1240/${v} = <b>${f(1240/v)} eV</b> → ${1240/v>=2.3?'gây được quang điện':'không gây quang điện (E < A)'}.`;}},
        {id:'li12-phong-xa',name:'Định luật phóng xạ và chu kì bán rã (mô phỏng)',subject:'Vật lí',grade:'12',kind:'crystal',apparatus:'Mô phỏng máy tính / xúc xắc tượng trưng hạt nhân, đồng hồ.',principle:'Số hạt còn lại N = N₀·(1/2)^(t/T); sau mỗi chu kì bán rã còn một nửa.',steps:'Gieo xúc xắc tượng trưng phân rã qua nhiều lượt → đếm số hạt còn lại → vẽ đồ thị',observation:'Số hạt giảm theo hàm mũ, không bao giờ về đúng 0 trong mô hình lí tưởng.',safety:'Không dùng nguồn phóng xạ thật ở trường phổ thông; chỉ mô phỏng.',param:{label:'Số chu kì bán rã đã qua',min:0,max:6,step:1,value:2,unit:'chu kì'},result:function(v){return `Phần hạt nhân còn lại: <b>${f(100*Math.pow(0.5,v),2)}%</b> so với ban đầu.`;}},
        {id:'li12-quang-pho',name:'Quang phổ vạch của nguyên tố',subject:'Vật lí',grade:'12',kind:'lens',apparatus:'Đèn hơi sodium / hydrogen, máy quang phổ, lăng kính.',principle:'Mỗi nguyên tố phát quang phổ vạch đặc trưng riêng (Na: vạch vàng 589 nm).',steps:'Đốt muối kim loại / bật đèn hơi → quan sát vạch màu qua máy quang phổ',observation:'Các vạch màu rời rạc trên nền tối, vị trí đặc trưng cho nguyên tố.',safety:'Không nhìn lâu vào đèn sáng mạnh.',param:{label:'Bước sóng vạch sáng',min:400,max:700,step:10,value:589,unit:'nm'},result:function(v){return `Vạch ${v} nm thuộc vùng <b>${v<450?'tím–lam':v<520?'lam–lục':v<600?'vàng–cam':'đỏ'}</b> của quang phổ nhìn thấy.`;}},
        {id:'hoa12-glucose-cuoh2',name:'Glucose + Cu(OH)₂',subject:'Hóa học',grade:'12',kind:'flame',variants:[{id:'thuong',label:'Nhiệt độ thường'},{id:'dun',label:'🔥 Đun nóng'}],apparatus:'Ống nghiệm, dung dịch glucose, dung dịch CuSO₄, dung dịch NaOH, đèn cồn, kẹp ống nghiệm.',principle:'Ở nhiệt độ thường glucose hòa tan Cu(OH)₂ tạo phức xanh lam trong suốt (nhiều nhóm –OH kề nhau); đun nóng, nhóm –CHO khử Cu(OH)₂ thành kết tủa Cu₂O đỏ gạch.',steps:'Tạo Cu(OH)₂ từ CuSO₄ + NaOH → thêm glucose, lắc: dung dịch xanh lam trong → bấm nút Đun nóng (đun ống trên đèn cồn) → quan sát kết tủa đỏ gạch',observation:'Nhiệt độ thường: dung dịch xanh lam trong suốt. Đun nóng: xuất hiện kết tủa đỏ gạch Cu₂O lắng xuống đáy.',safety:'NaOH ăn mòn; đun ống nghiệm hướng miệng ra xa người, kẹp chắc tay.',param:{label:'Khối lượng glucose',min:0.9,max:9,step:0.9,value:1.8,unit:'g'},result:function(v){return `${f(v,1)} g glucose khử tạo tối đa khoảng <b>${f(v/180*143)} g Cu₂O</b> đỏ gạch khi đun nóng với Cu(OH)₂ dư.`;}},
        {id:'hoa12-saccharose-thuy-phan',name:'Thủy phân saccharose rồi tráng bạc',subject:'Hóa học',grade:'12',kind:'flame',variants:[{id:'chua',label:'Chưa thủy phân'},{id:'sau',label:'Đã thủy phân'}],apparatus:'Ống nghiệm, dung dịch saccharose, dung dịch H₂SO₄ loãng, dung dịch NaOH, thuốc thử Tollens, đèn cồn.',principle:'Saccharose không có nhóm –CHO nên không tráng bạc; thủy phân trong acid tạo glucose + fructose, trung hòa rồi cho tác dụng Tollens sẽ tráng bạc.',steps:'Đun saccharose với H₂SO₄ loãng vài phút → để nguội, trung hòa bằng NaOH → thêm thuốc thử Tollens → ngâm nước ấm',observation:'Trước thủy phân: không tráng bạc. Sau thủy phân: lớp bạc sáng bám thành ống nghiệm.',safety:'Acid/base ăn mòn; thuốc thử Tollens pha mới, hủy ngay sau dùng.',param:{label:'Khối lượng saccharose',min:1.71,max:17.1,step:1.71,value:3.42,unit:'g'},result:function(v){return `${f(v)} g saccharose thủy phân cho ${f(v/342*180)} g glucose, tạo tối đa <b>${f(v/342*2*108)} g Ag</b> khi tráng bạc.`;}},
        {id:'hoa12-aniline-br2',name:'Aniline tác dụng với nước bromine',subject:'Hóa học',grade:'12',kind:'beaker',apparatus:'Ống nghiệm, dung dịch aniline, nước bromine.',principle:'Nhóm –NH₂ hoạt hóa mạnh vòng benzene: aniline + 3Br₂ → 2,4,6-tribromoaniline↓ trắng + 3HBr.',steps:'Nhỏ nước bromine vào dung dịch aniline → lắc nhẹ → quan sát',observation:'Nước bromine mất màu, kết tủa trắng xuất hiện ngay.',safety:'Aniline và bromine đều độc; làm lượng nhỏ, tránh hít hơi.',param:{label:'Khối lượng aniline',min:0.465,max:4.65,step:0.465,value:0.93,unit:'g'},result:function(v){return `${f(v)} g aniline cần <b>${f(v/93*3*160)} g Br₂</b> và tạo ${f(v/93*330)} g kết tủa trắng.`;}},
        {id:'hoa12-nhan-biet-fe',name:'Nhận biết Fe²⁺ và Fe³⁺ bằng NaOH / KSCN',subject:'Hóa học',grade:'12',kind:'color',variants:[{id:'fe2',label:'Ống Fe²⁺ + NaOH'},{id:'fe3',label:'Ống Fe³⁺ + NaOH'},{id:'kscn',label:'Fe³⁺ + KSCN'}],apparatus:'Ống nghiệm, dung dịch FeSO₄, dung dịch FeCl₃, dung dịch NaOH, dung dịch KSCN.',principle:'Fe²⁺ + 2OH⁻ → Fe(OH)₂↓ trắng xanh, hóa nâu trong không khí; Fe³⁺ + 3OH⁻ → Fe(OH)₃↓ nâu đỏ; Fe³⁺ + SCN⁻ → phức đỏ máu.',steps:'Chọn ống Fe²⁺ hoặc Fe³⁺, nhỏ NaOH → quan sát màu kết tủa → chọn Fe³⁺ + KSCN để thấy màu đỏ máu',observation:'Fe(OH)₂ trắng xanh chuyển nâu; Fe(OH)₃ nâu đỏ; KSCN cho màu đỏ máu với Fe³⁺.',safety:'Muối sắt làm ố da/quần áo; rửa tay sau thí nghiệm.',param:{label:'Thể tích FeCl₃ 0,1M',min:5,max:50,step:5,value:20,unit:'mL'},result:function(v){return `Kết tủa Fe(OH)₃ tạo thành: <b>${f(v/1000*0.1*107,3)} g</b>.`;}},
        {id:'hoa12-aloh3-luong-tinh',name:'Tính lưỡng tính của Al(OH)₃ với acid và base',subject:'Hóa học',grade:'12',kind:'beaker',variants:[{id:'acid',label:'Thêm HCl'},{id:'base',label:'Thêm NaOH dư'}],apparatus:'Ống nghiệm, dung dịch AlCl₃, dung dịch NaOH, dung dịch HCl.',principle:'Al(OH)₃ kết tủa keo trắng tan trong cả acid: Al(OH)₃ + 3HCl → AlCl₃ + 3H₂O và base mạnh: Al(OH)₃ + NaOH → Na[Al(OH)₄].',steps:'Tạo kết tủa Al(OH)₃ bằng NaOH vừa đủ → bấm Thêm HCl hoặc Thêm NaOH dư → quan sát kết tủa tan',observation:'Kết tủa keo trắng tan trong cả hai ống, dung dịch trong trở lại.',safety:'HCl, NaOH ăn mòn; nhỏ từ từ từng giọt.',param:{label:'Khối lượng Al(OH)₃',min:0.78,max:7.8,step:0.78,value:1.56,unit:'g'},result:function(v){return `${f(v)} g Al(OH)₃ cần <b>${f(v/78*3*36.5)} g HCl</b> hoặc ${f(v/78*40)} g NaOH để tan hết.`;}},
        {id:'hoa11-nhan-biet-nh4',name:'Nhận biết ion NH₄⁺ bằng NaOH đun nóng',subject:'Hóa học',grade:'11',kind:'bubbles',apparatus:'Ống nghiệm, dung dịch NH₄Cl, dung dịch NaOH, giấy quỳ tím ẩm, đèn cồn.',principle:'NH₄⁺ + OH⁻ →(t°) NH₃↑ + H₂O; khí NH₃ làm quỳ tím ẩm hóa xanh.',steps:'Cho NH₄Cl + NaOH vào ống nghiệm → đun nhẹ → đưa giấy quỳ tím ẩm lên miệng ống',observation:'Khí mùi khai thoát ra, giấy quỳ tím ẩm chuyển xanh.',safety:'NH₃ kích ứng đường hô hấp; không ngửi trực tiếp miệng ống.',param:{label:'Khối lượng NH₄Cl',min:0.535,max:5.35,step:0.535,value:1.07,unit:'g'},result:function(v){return `${f(v)} g NH₄Cl tạo <b>${f(v/53.5*24.79)} L NH₃</b> ở điều kiện chuẩn.`;}},
        {id:'hoa11-nhan-biet-so4',name:'Nhận biết ion SO₄²⁻ bằng BaCl₂',subject:'Hóa học',grade:'11',kind:'beaker',apparatus:'Ống nghiệm, dung dịch Na₂SO₄, dung dịch BaCl₂, dung dịch HCl loãng.',principle:'Ba²⁺ + SO₄²⁻ → BaSO₄↓ trắng, không tan trong acid loãng (phân biệt với BaCO₃, BaSO₃).',steps:'Nhỏ BaCl₂ vào dung dịch chứa SO₄²⁻ → quan sát kết tủa → nhỏ HCl loãng kiểm tra độ tan',observation:'Kết tủa trắng BaSO₄ xuất hiện và không tan trong HCl loãng.',safety:'Muối barium tan có độc; không nếm, rửa tay sau thí nghiệm.',param:{label:'Thể tích Na₂SO₄ 0,1M',min:10,max:100,step:10,value:50,unit:'mL'},result:function(v){return `Kết tủa BaSO₄ tạo thành: <b>${f(v/1000*0.1*233,3)} g</b>.`;}},
        {id:'hoa12-dien-phan-nacl',name:'Điện phân dung dịch NaCl có màng ngăn',subject:'Hóa học',grade:'12',kind:'electrolysis',apparatus:'Bình điện phân có màng ngăn, điện cực graphite, dung dịch NaCl bão hòa, nguồn điện một chiều, giấy quỳ tím.',principle:'Cathode: 2H₂O + 2e⁻ → H₂ + 2OH⁻; anode: 2Cl⁻ → Cl₂ + 2e⁻. Màng ngăn không cho Cl₂ gặp NaOH tạo thành.',steps:'Lắp bình điện phân có màng ngăn → đóng điện → thử khí hai cực và quỳ tím phía cathode',observation:'Bọt H₂ ở cathode, khí Cl₂ vàng lục ở anode, dung dịch phía cathode làm quỳ hóa xanh (NaOH).',safety:'Cl₂ rất độc; chỉ mô phỏng/làm trong tủ hút, lượng nhỏ.',param:{label:'Cường độ dòng điện (30 phút)',min:0.5,max:5,step:0.5,value:2,unit:'A'},result:function(v){return `Sau 30 phút thu được <b>${f(v*1800/(2*96500)*40)} g NaOH</b> và ${f(v*1800/(2*96500)*24.79)} L Cl₂ ở đkc.`;}},
        {id:'hoa12-cao-nuoc',name:'Calcium oxide tác dụng với nước (tôi vôi)',subject:'Hóa học',grade:'12',kind:'flame',apparatus:'Cốc thủy tinh, vôi sống CaO, nước cất, nhiệt kế, phenolphtalein.',principle:'CaO + H₂O → Ca(OH)₂, phản ứng tỏa nhiều nhiệt; dung dịch thu được có tính base mạnh.',steps:'Cho CaO vào cốc → rót nước từ từ → đo nhiệt độ → nhỏ phenolphtalein',observation:'Hỗn hợp sôi sủi, bốc hơi, nhiệt độ tăng mạnh; phenolphtalein hóa hồng.',safety:'CaO và Ca(OH)₂ gây bỏng da/mắt; đeo kính, không chạm tay ướt vào vôi sống.',param:{label:'Khối lượng CaO',min:5.6,max:56,step:5.6,value:11.2,unit:'g'},result:function(v){return `${f(v,1)} g CaO cần ${f(v/56*18)} g nước và tạo <b>${f(v/56*74)} g Ca(OH)₂</b>.`;}},
        {id:'hoa10-dieu-che-hcl',name:'Điều chế và thử tính chất khí HCl',subject:'Hóa học',grade:'10',kind:'bubbles',apparatus:'Ống nghiệm chịu nhiệt, NaCl rắn, dung dịch H₂SO₄ đặc, đèn cồn, giấy quỳ tím ẩm, bình thu khí.',principle:'NaCl + H₂SO₄(đặc) →(t°) NaHSO₄ + HCl↑; khí HCl tan nhiều trong nước tạo dung dịch acid mạnh.',steps:'Đun nhẹ NaCl với H₂SO₄ đặc → dẫn khí HCl vào bình thu → đưa quỳ tím ẩm vào miệng bình',observation:'Khí không màu bốc khói trong không khí ẩm, làm quỳ tím ẩm hóa đỏ.',safety:'HCl và H₂SO₄ đặc ăn mòn mạnh, khí độc; bắt buộc tủ hút.',param:{label:'Khối lượng NaCl',min:0.585,max:5.85,step:0.585,value:1.17,unit:'g'},result:function(v){return `${f(v)} g NaCl tạo <b>${f(v/58.5*24.79)} L HCl</b> ở điều kiện chuẩn.`;}},
        {id:'hoa12-nhiet-nhom',name:'Phản ứng nhiệt nhôm (Al khử Fe₂O₃)',subject:'Hóa học',grade:'12',kind:'flame',apparatus:'Chén sứ chịu nhiệt, bột Al, bột Fe₂O₃, dây magnesium mồi lửa, cát khô.',principle:'2Al + Fe₂O₃ →(t° cao) Al₂O₃ + 2Fe; phản ứng tỏa nhiệt rất mạnh, sắt nóng chảy.',steps:'Trộn bột Al + Fe₂O₃ trong chén trên cát → mồi lửa bằng dây Mg → quan sát từ xa',observation:'Phản ứng cháy sáng chói, tia lửa bắn, sắt nóng chảy đóng thành cục kim loại.',safety:'Rất nguy hiểm: chỉ xem mô phỏng/video, tuyệt đối không tự làm tại nhà.',param:{label:'Khối lượng Fe₂O₃',min:16,max:160,step:16,value:32,unit:'g'},result:function(v){return `${f(v,1)} g Fe₂O₃ cần ${f(v/160*54)} g Al và tạo <b>${f(v/160*112)} g Fe</b> nóng chảy.`;}},
        {id:'hoa12-bao-ve-zn',name:'Bảo vệ sắt khỏi ăn mòn bằng kẽm (anode hi sinh)',subject:'Hóa học',grade:'12',kind:'beaker',variants:[{id:'tran',label:'Đinh sắt trần'},{id:'zn',label:'Đinh quấn Zn'}],apparatus:'Đĩa petri chứa agar + NaCl + chất chỉ thị, đinh sắt, lá kẽm quấn đinh, K₃[Fe(CN)₆], phenolphtalein.',principle:'Zn hoạt động mạnh hơn Fe nên bị oxi hóa thay sắt (anode hi sinh); sắt được bảo vệ không tạo Fe²⁺.',steps:'Đặt đinh sắt vào đĩa agar chỉ thị → quan sát đinh trần, rồi bấm Đinh quấn Zn để so sánh',observation:'Đinh trần xuất hiện vùng xanh (Fe²⁺); đinh quấn Zn không có vùng xanh, Zn bị ăn mòn thay.',safety:'Rửa tay sau khi tiếp xúc muối sắt/kẽm.',param:{label:'Thời gian quan sát',min:1,max:30,step:1,value:10,unit:'phút'},result:function(v){return `Sau ${v} phút, đinh trần <b>${v<5?'bắt đầu xuất hiện vùng xanh Fe²⁺':'vùng xanh lan rộng, sắt đang bị ăn mòn'}</b>; đinh quấn Zn vẫn được bảo vệ.`;}},
        {id:'hoa12-amino-acid-chi-thi',name:'Tính acid – base của amino acid với chỉ thị',subject:'Hóa học',grade:'12',kind:'color',variants:[{id:'glu',label:'Glutamic acid'},{id:'gly',label:'Glycine'},{id:'lys',label:'Lysine'}],apparatus:'Ống nghiệm, dung dịch glycine, dung dịch lysine, dung dịch glutamic acid, giấy quỳ tím.',principle:'Amino acid lưỡng tính; lysine (dư –NH₂) làm quỳ hóa xanh, glutamic acid (dư –COOH) làm quỳ hóa đỏ, glycine gần trung tính.',steps:'Nhúng quỳ tím vào ba dung dịch amino acid → so màu',observation:'Lysine: quỳ xanh; glutamic acid: quỳ đỏ; glycine: quỳ gần như không đổi màu.',safety:'Chỉ dùng dung dịch loãng; rửa tay sau thí nghiệm.',param:{label:'pH dung dịch amino acid',min:1,max:13,step:1,value:7,unit:''},result:function(v){return `pH = ${v}: dung dịch <b>${v<7?'có tính acid, quỳ hóa đỏ':v>7?'có tính base, quỳ hóa xanh':'gần trung tính, quỳ không đổi màu'}</b>.`;}},

        {id:'li11-suat-dien-dong',name:'Đo suất điện động và điện trở trong của nguồn',subject:'Vật lí',grade:'11',kind:'circuit',apparatus:'Pin, biến trở, ampe kế, vôn kế, khóa K, dây nối.',principle:'Hiệu điện thế mạch ngoài U = E − Ir; vẽ đồ thị U–I, giao điểm trục U là E, độ dốc là −r.',steps:'Thay đổi biến trở → ghi các cặp U, I → vẽ đồ thị U theo I → suy ra E và r',observation:'U giảm tuyến tính khi I tăng do sụt áp trên điện trở trong.',safety:'Không đoản mạch pin; chọn thang đo phù hợp.',param:{label:'Cường độ dòng điện (E = 6 V, r = 1 Ω)',min:0,max:3,step:0.1,value:1,unit:'A'},result:function(v){return `Hiệu điện thế mạch ngoài U = 6 − ${f(v,1)}·1 = <b>${f(6-v,1)} V</b>.`;} },
        {id:'li11-dien-tro-suat',name:'Đo điện trở suất của dây dẫn kim loại',subject:'Vật lí',grade:'11',kind:'circuit',apparatus:'Dây hợp kim dài, thước đo chiều dài, panme đo đường kính, ampe kế, vôn kế, nguồn điện.',principle:'R = ρl/S nên ρ = RS/l, với S = πd²/4.',steps:'Đo l và d của dây → đo U, I tính R → tính điện trở suất ρ',observation:'Điện trở tăng tỉ lệ với chiều dài dây, giảm khi tiết diện lớn.',safety:'Dòng điện nhỏ để dây không nóng làm thay đổi điện trở.',param:{label:'Chiều dài dây (R = 10 Ω, d = 0,5 mm)',min:0.5,max:5,step:0.1,value:2,unit:'m'},result:function(v){return `Điện trở suất ρ = RS/l ≈ <b>${f(10*Math.PI*Math.pow(0.25e-3,2)/v*1e6,2)}·10⁻⁶ Ω·m</b>.`;} },
        {id:'li11-luc-lorentz',name:'Lực Lorentz: electron chuyển động tròn trong từ trường',subject:'Vật lí',grade:'11',kind:'magnet',apparatus:'Ống tia điện tử / mô phỏng, nam châm điện, nguồn cao áp.',principle:'Lực Lorentz f = |q|vBsinα luôn vuông góc vận tốc, làm hạt chuyển động tròn bán kính R = mv/(|q|B).',steps:'Cho electron bay vuông góc đường sức từ → quan sát quỹ đạo cong tròn → tăng B',observation:'Quỹ đạo là đường tròn; B càng mạnh bán kính càng nhỏ.',safety:'Nguồn cao áp nguy hiểm; ở trường phổ thông chủ yếu mô phỏng.',param:{label:'Cảm ứng từ B (v = 2·10⁶ m/s)',min:0.1,max:2,step:0.1,value:0.5,unit:'mT'},result:function(v){return `Bán kính quỹ đạo electron R = mv/(eB) ≈ <b>${f(9.11e-31*2e6/(1.6e-19*v*1e-3)*100,1)} cm</b>.`;} },
        {id:'li11-tu-cam',name:'Hiện tượng tự cảm khi đóng/ngắt mạch cuộn dây',subject:'Vật lí',grade:'11',kind:'circuit',variants:[{id:'dong',label:'Đóng mạch'},{id:'ngat',label:'Ngắt mạch'}],apparatus:'Cuộn dây nhiều vòng, bóng đèn, pin, khóa K, điện trở.',principle:'Suất điện động tự cảm e = −LΔI/Δt chống lại sự thay đổi dòng điện qua cuộn dây.',steps:'Đóng khóa: quan sát đèn sáng chậm → ngắt khóa: quan sát đèn lóe sáng rồi tắt',observation:'Đèn nhánh cuộn dây sáng/tắt chậm hơn đèn nhánh điện trở; khi ngắt có thể lóe sáng.',safety:'Không ngắt mạch cuộn dây lớn đột ngột gần mặt; tia lửa điện ở khóa.',param:{label:'Độ tự cảm L (ΔI = 1 A trong 0,1 s)',min:0.1,max:2,step:0.1,value:0.5,unit:'H'},result:function(v){return `Suất điện động tự cảm |e| = L·ΔI/Δt = <b>${f(v*1/0.1,1)} V</b>.`;} },
        {id:'li11-chiet-suat',name:'Đo chiết suất của nước bằng tia laser',subject:'Vật lí',grade:'11',kind:'lens',apparatus:'Bể nước trong suốt, nguồn laser, thước đo góc, màn hứng.',principle:'Định luật khúc xạ: sin i = n sin r (ánh sáng từ không khí vào nước).',steps:'Chiếu laser xiên vào mặt nước → đo góc tới i và góc khúc xạ r → tính n = sin i/sin r',observation:'Tia sáng gãy khúc về phía pháp tuyến khi vào nước.',safety:'Tuyệt đối không nhìn trực tiếp tia laser.',param:{label:'Góc tới i (n nước = 1,33)',min:10,max:80,step:5,value:45,unit:'°'},result:function(v){return `Góc khúc xạ r = arcsin(sin${v}°/1,33) = <b>${f(Math.asin(Math.sin(v*Math.PI/180)/1.33)*180/Math.PI,1)}°</b>.`;} },
        {id:'li11-cong-huong-co',name:'Dao động cưỡng bức và cộng hưởng cơ',subject:'Vật lí',grade:'11',kind:'spring',apparatus:'Con lắc lò xo, động cơ rung có tần số điều chỉnh, thước đo biên độ.',principle:'Biên độ dao động cưỡng bức cực đại khi tần số ngoại lực bằng tần số riêng (cộng hưởng).',steps:'Tăng dần tần số rung → ghi biên độ → tìm tần số cho biên độ lớn nhất',observation:'Biên độ tăng vọt khi tần số rung trùng tần số riêng của hệ.',safety:'Cố định giá đỡ chắc, tránh biên độ quá lớn làm rơi quả nặng.',param:{label:'Tần số ngoại lực (f riêng = 2 Hz)',min:0.5,max:4,step:0.1,value:2,unit:'Hz'},result:function(v){return `f = ${f(v,1)} Hz: biên độ <b>${Math.abs(v-2)<0.15?'cực đại — cộng hưởng!':Math.abs(v-2)<0.7?'khá lớn, gần cộng hưởng':'nhỏ, xa cộng hưởng'}</b>.`;} },
        {id:'li10-ap-suat-chat-long',name:'Áp suất chất lỏng theo độ sâu',subject:'Vật lí',grade:'10',kind:'beaker',apparatus:'Bình nước cao, ống chữ U chứa nước màu, đầu dò màng cao su, thước đo độ sâu.',principle:'Áp suất chất lỏng p = p₀ + ρgh: càng sâu áp suất càng lớn.',steps:'Đưa đầu dò xuống các độ sâu khác nhau → đọc chênh lệch mực nước trong ống chữ U',observation:'Càng xuống sâu, chênh lệch mực nước càng lớn.',safety:'Giữ đầu dò thẳng đứng, tránh nước vào ống khí.',param:{label:'Độ sâu đầu dò',min:0.1,max:1,step:0.05,value:0.4,unit:'m'},result:function(v){return `Áp suất dư do cột nước: ρgh = <b>${f(1000*9.8*v,0)} Pa</b> (chưa kể áp suất khí quyển).`;} },
        {id:'li10-archimedes',name:'Lực đẩy Archimedes',subject:'Vật lí',grade:'10',kind:'spring',apparatus:'Lực kế, quả nặng kim loại, cốc nước, cốc hứng nước tràn.',principle:'Lực đẩy F = ρgV phần chất lỏng bị chiếm chỗ; số chỉ lực kế giảm khi vật nhúng trong nước.',steps:'Treo vật vào lực kế đọc P → nhúng ngập trong nước đọc P′ → so sánh thể tích nước tràn',observation:'Số chỉ lực kế giảm đúng bằng trọng lượng nước tràn ra.',safety:'Nhúng từ từ, tránh bắn nước vào lực kế.',param:{label:'Thể tích phần vật chìm',min:10,max:200,step:10,value:80,unit:'cm³'},result:function(v){return `Lực đẩy Archimedes F = ρgV = <b>${f(1000*9.8*v*1e-6)} N</b>.`;} },
        {id:'li12-can-bang-nhiet',name:'Cân bằng nhiệt khi trộn nước nóng – lạnh',subject:'Vật lí',grade:'12',kind:'flame',apparatus:'Nhiệt lượng kế, hai cốc nước nóng/lạnh, nhiệt kế, cân.',principle:'Nhiệt lượng tỏa ra bằng nhiệt lượng thu vào: m₁c(t₁−t) = m₂c(t−t₂).',steps:'Đo khối lượng và nhiệt độ hai phần nước → trộn trong nhiệt lượng kế → đo nhiệt độ cân bằng',observation:'Nhiệt độ cân bằng nằm giữa hai nhiệt độ ban đầu, gần phía phần nước nhiều hơn.',safety:'Cẩn thận nước nóng gây bỏng; khuấy nhẹ đều.',param:{label:'Khối lượng nước nóng 80 °C (200 g nước 20 °C)',min:50,max:500,step:50,value:200,unit:'g'},result:function(v){return `Nhiệt độ cân bằng t = (${v}·80 + 200·20)/(${v}+200) = <b>${f((v*80+200*20)/(v+200),1)} °C</b>.`;} },
        {id:'li10-nem-xien',name:'Chuyển động ném xiên (góc ném và tầm xa)',subject:'Vật lí',grade:'10',kind:'drop',apparatus:'Súng lò xo bắn bi có thước đo góc, viên bi thép, giấy than, thước dây, giá đỡ.',principle:'Ném xiên với v₀, góc α (bắn và rơi cùng mức): tầm xa L = v₀²sin2α/g, độ cao cực đại H = (v₀sinα)²/(2g); L lớn nhất khi α = 45°.',steps:'Đặt súng ở góc α → bắn bi → đánh dấu điểm rơi trên giấy than → đo tầm xa L → đổi góc và lặp lại',observation:'Bi vẽ quỹ đạo parabol; tăng α từ 15° tới 45° tầm xa tăng, quá 45° tầm xa giảm dần dù bi bay cao hơn.',safety:'Chắn khu vực bi rơi, không hướng súng về phía người.',param:{label:'Góc ném α (v₀ = 10 m/s, g = 10 m/s²)',min:15,max:75,step:5,value:45,unit:'°'},result:function(v){var a=v*Math.PI/180;return `α = ${v}°: tầm xa <b>L = ${f(10*Math.sin(2*a))} m</b>, độ cao cực đại H = ${f(5*Math.sin(a)*Math.sin(a))} m, thời gian bay t = ${f(2*Math.sin(a))} s.`;}},
        {id:'hoa11-ethanol-na',name:'Ethanol tác dụng với sodium',subject:'Hóa học',grade:'11',kind:'bubbles',apparatus:'Ống nghiệm khô, ethanol tuyệt đối, mẩu Na nhỏ, kẹp gắp, que đóm.',principle:'2C₂H₅OH + 2Na → 2C₂H₅ONa + H₂↑: nguyên tử H của nhóm –OH bị Na thế, chứng tỏ H trong –OH linh động (nhưng kém H của nước).',steps:'Rót ethanol tuyệt đối vào ống nghiệm khô → dùng kẹp thả mẩu Na nhỏ vào → quan sát bọt khí → đưa que đóm đang cháy tới miệng ống',observation:'Bọt khí H₂ thoát ra đều, mẩu Na tan dần (êm hơn Na + nước nhiều); khí cháy với tiếng nổ nhỏ.',safety:'Ethanol dễ cháy, Na phản ứng mạnh với nước: ống phải khô, lượng Na thật nhỏ, tránh xa ngọn lửa trừ lúc thử khí.',param:{label:'Khối lượng Na',min:0.23,max:2.3,step:0.23,value:0.46,unit:'g'},result:function(v){return `${f(v)} g Na (ethanol dư) tạo <b>${f(v/23/2*24.79)} L H₂</b> ở điều kiện chuẩn.`;}},
        {id:'hoa11-glycerol-cuoh2',name:'Glycerol hòa tan Cu(OH)₂ tạo phức xanh lam',subject:'Hóa học',grade:'11',kind:'color',apparatus:'Ống nghiệm, glycerol, dung dịch CuSO₄, dung dịch NaOH, ống nhỏ giọt.',principle:'Glycerol là polyalcohol có các nhóm –OH kề nhau: hòa tan kết tủa Cu(OH)₂ tạo phức đồng glycerate xanh lam đậm, trong suốt — phản ứng nhận biết polyalcohol.',steps:'Tạo Cu(OH)₂ từ CuSO₄ + NaOH trong hai ống → một ống để đối chứng → nhỏ glycerol vào ống còn lại, lắc nhẹ',observation:'Ống đối chứng: kết tủa xanh nhạt lơ lửng. Ống thêm glycerol: kết tủa tan hết thành dung dịch xanh lam đậm trong suốt.',safety:'NaOH ăn mòn; đeo kính bảo hộ, rửa tay sau thí nghiệm.',param:{label:'Khối lượng Cu(OH)₂ cần hòa tan',min:0.49,max:4.9,step:0.49,value:0.98,unit:'g'},result:function(v){var g=v*184/98;return `${f(v)} g Cu(OH)₂ cần tối thiểu khoảng <b>${f(g)} g glycerol (≈ ${f(g/1.26)} mL)</b> theo tỉ lệ 1 Cu(OH)₂ : 2 glycerol.`;}},
        {id:'hoa10-thang-hoa-iodine',name:'Thăng hoa của iodine',subject:'Hóa học',grade:'10',kind:'crystal',apparatus:'Cốc thủy tinh, tinh thể iodine, mặt kính đồng hồ chứa nước đá, đèn cồn, kẹp gắp.',principle:'Iodine thăng hoa: I₂ (rắn) → I₂ (hơi tím) khi đun nhẹ và ngưng tụ thẳng thành tinh thể rắn trên bề mặt lạnh, không qua trạng thái lỏng (ở áp suất thường).',steps:'Cho vài tinh thể iodine vào cốc → đậy mặt kính đồng hồ chứa nước đá lên miệng cốc → đun nhẹ bằng đèn cồn → quan sát hơi tím và tinh thể bám dưới mặt kính',observation:'Hơi màu tím bốc lên lấp đầy cốc; mặt dưới kính lạnh xuất hiện tinh thể iodine đen tím lấp lánh.',safety:'Hơi iodine độc, kích ứng mắt và đường hô hấp: đun nhẹ, làm trong tủ hút, không hít trực tiếp.',param:{label:'Khối lượng iodine',min:0.5,max:5,step:0.5,value:2,unit:'g'},result:function(v){return `${f(v,1)} g iodine = <b>${f(v/254,3)} mol I₂</b>; càng nhiều iodine, hơi tím càng đậm và lớp tinh thể ngưng tụ càng dày.`;}},
        {id:'hoa11-benzene-br2',name:'Benzene không làm mất màu nước bromine (so với alkene)',subject:'Hóa học',grade:'11',kind:'color',apparatus:'Hai ống nghiệm, benzene, nước bromine, dung dịch hex-1-ene (đối chứng alkene), ống nhỏ giọt.',principle:'Vòng benzene bền nhờ hệ electron π liên hợp: không cộng Br₂ (khi không có xúc tác FeBr₃) nên màu cam còn nguyên; alkene có liên kết đôi C=C cộng Br₂ làm mất màu ngay.',steps:'Cho benzene vào ống 1, hex-1-ene vào ống 2 → nhỏ cùng lượng nước bromine vào hai ống → lắc nhẹ, so sánh màu',observation:'Ống benzene: màu cam của Br₂ vẫn còn (lớp benzene nhẹ nổi trên). Ống alkene: mất màu cam nhanh chóng.',safety:'Benzene độc, gây ung thư; bromine ăn mòn: giáo viên biểu diễn lượng nhỏ trong tủ hút, học sinh không tự làm.',param:{label:'Thể tích nước bromine 0,05 mol/L mỗi ống',min:1,max:10,step:1,value:4,unit:'mL'},result:function(v){return `${v} mL nước Br₂ 0,05M chứa ${f(0.05*v)} mmol Br₂: ống benzene <b>giữ nguyên màu cam</b>, ống alkene mất màu khi có ít nhất <b>${f(4.2*v)} mg hex-1-ene</b> cộng hết Br₂.`;}},
        {id:'li10-newton-2',name:'Định luật II Newton (xe lăn và quả cân treo)',subject:'Vật lí',grade:'10',kind:'wave',apparatus:'Xe lăn, máng khí, ròng rọc, quả cân treo, cổng quang điện, cân.',principle:'Hệ xe (M) + quả cân treo (m): gia tốc a = mg/(M + m) (g = 10 m/s²); tăng lực kéo thì a tăng, tăng khối lượng hệ thì a giảm — kiểm chứng a = F/m.',steps:'Cân xe M → nối xe qua ròng rọc với quả cân m → thả hệ, cổng quang điện đo vận tốc tại hai vị trí → tính a và so với mg/(M + m)',observation:'Xe chuyển động nhanh dần đều; quả cân càng nặng xe tăng tốc càng rõ, quãng đường đi được trong các khoảng thời gian bằng nhau tăng dần.',safety:'Đỡ quả cân khi rơi hết hành trình, tránh kẹp tay vào ròng rọc.',param:{label:'Khối lượng quả cân treo (xe M = 1 kg)',min:50,max:500,step:50,value:200,unit:'g'},result:function(v){var F=v/1000*10;return `Lực kéo F = ${f(F,1)} N, gia tốc hệ <b>a = ${f(F/(1+v/1000))} m/s²</b> (M = 1 kg, g = 10 m/s²).`;}},
        {id:'li10-bao-toan-co-nang',name:'Bảo toàn cơ năng của con lắc đơn',subject:'Vật lí',grade:'10',kind:'pendulum',apparatus:'Con lắc đơn (dây treo, quả nặng), giá đỡ, thước đo góc, cổng quang điện ở vị trí thấp nhất.',principle:'Bỏ qua ma sát: cơ năng bảo toàn mgh = ½mv²max, với h = L(1 − cosα) là độ cao thả so với vị trí thấp nhất; v_max = √(2gh) không phụ thuộc khối lượng quả nặng.',steps:'Đo chiều dài dây L → kéo quả nặng lệch góc α rồi thả không vận tốc đầu → cổng quang điện đo v tại vị trí thấp nhất → so với √(2gL(1 − cosα))',observation:'Quả nặng nhanh nhất ở vị trí thấp nhất, chậm dần khi lên cao; góc thả càng lớn tốc độ cực đại càng lớn.',safety:'Giữ khoảng trống cho quả nặng dao động, dây treo chắc chắn.',param:{label:'Góc thả α (L = 1 m, g = 10 m/s²)',min:10,max:60,step:5,value:30,unit:'°'},result:function(v){var h=1-Math.cos(v*Math.PI/180);return `α = ${v}°: độ cao thả h = ${f(h,3)} m, tốc độ cực đại <b>v_max = ${f(Math.sqrt(20*h))} m/s</b> ở vị trí thấp nhất.`;}},
        {id:'li11-giao-thoa-song-nuoc',name:'Giao thoa sóng nước hai nguồn',subject:'Vật lí',grade:'11',kind:'wave',apparatus:'Khay nước trong suốt, hai nguồn rung S₁ S₂ gắn cần rung, máy phát tần số, đèn chiếu sáng, thước.',principle:'Hai nguồn kết hợp cùng tần số: điểm cực đại khi d₂ − d₁ = kλ, cực tiểu khi d₂ − d₁ = (k + ½)λ; bước sóng λ = v/f.',steps:'Đổ nước mỏng vào khay → cho hai đầu rung chạm mặt nước, bật máy phát tần số → chiếu đèn quan sát hệ gợn sóng → đo λ và đổi tần số',observation:'Mặt nước xuất hiện các đường gợn cực đại xen kẽ vùng yên (cực tiểu) dạng hyperbol; tần số càng cao các gợn càng sít nhau.',safety:'Giữ máy phát tần số khô, tránh nước bắn vào thiết bị điện.',param:{label:'Tần số rung f (v sóng nước ≈ 0,30 m/s)',min:5,max:25,step:1,value:10,unit:'Hz'},result:function(v){return `f = ${v} Hz: bước sóng <b>λ = v/f = ${f(30/v,1)} cm</b>; hai gợn cực đại liên tiếp cách nhau khoảng λ/2 = ${f(15/v,1)} cm dọc đường nối hai nguồn.`;}},
        {id:'li11-may-phat-dien',name:'Máy phát điện xoay chiều đơn giản',subject:'Vật lí',grade:'11',kind:'magnet',apparatus:'Khung dây quay, nam châm chữ U, tay quay, vòng trượt và chổi quét, bóng đèn.',principle:'Khung dây N vòng quay đều trong từ trường B: suất điện động e = E₀sin(ωt) với E₀ = NBSω; quay càng nhanh điện áp càng lớn và đèn nhấp nháy càng nhanh.',steps:'Quay tay quay đều → quan sát bóng đèn sáng nhấp nháy → quay nhanh dần và so độ sáng/tần số nhấp nháy',observation:'Đèn sáng tối luân phiên theo chiều dòng điện đổi dấu mỗi nửa vòng quay; quay nhanh đèn sáng hơn, nhấp nháy nhanh hơn.',safety:'Quay đều tay, tránh kẹp tay vào tay quay và chổi quét.',param:{label:'Tần số quay khung dây (N = 100 vòng, B = 0,1 T, S = 0,01 m²)',min:1,max:10,step:1,value:5,unit:'vòng/s'},result:function(v){var E0=100*0.1*0.01*2*Math.PI*v;return `Quay ${v} vòng/s: E₀ = NBSω = <b>${f(E0)} V</b>, giá trị hiệu dụng E = ${f(E0/Math.SQRT2)} V, dòng điện đổi chiều ${2*v} lần mỗi giây.`;}},
        {id:'li12-dang-tich',name:'Quá trình đẳng tích (p/T không đổi)',subject:'Vật lí',grade:'12',kind:'gas',apparatus:'Bình thủy tinh kín thể tích không đổi, áp kế, nhiệt kế, chậu nước nóng, đèn cồn.',principle:'Thể tích không đổi: p/T = hằng số (định luật Charles/Gay-Lussac dạng đẳng tích, T tính bằng Kelvin); đun nóng khí trong bình kín làm áp suất tăng tỉ lệ với nhiệt độ tuyệt đối.',steps:'Ghi áp suất và nhiệt độ ban đầu → đun chậu nước nóng dần → ghi p, T ở các nhiệt độ khác nhau → kiểm tra p/T không đổi',observation:'Kim áp kế tăng dần khi nước nóng lên dù thể tích bình không đổi; các phân tử khí chuyển động nhanh hơn, va chạm thành bình mạnh hơn.',safety:'Không đun quá nóng bình kín (áp suất tăng gây nổ vỡ); cẩn thận nước nóng gây bỏng.',param:{label:'Nhiệt độ khí (p₁ = 1 atm ở 300 K)',min:300,max:450,step:10,value:360,unit:'K'},result:function(v){var pp=v/300;return `T = ${v} K, V không đổi: <b>p = ${f(pp)} atm ≈ ${f(pp*101.3,1)} kPa</b> (p/T = 1/300 atm/K).`;}},
        {id:'hoa12-keo-soi-nylon66',name:'Kéo sợi tơ nylon-6,6 từ mặt phân cách hai dung dịch',subject:'Hóa học',grade:'12',kind:'beaker',apparatus:'Cốc thủy tinh 250 mL, dung dịch hexamethylenediamine trong nước (có NaOH), dung dịch adipoyl chloride trong hexane, kẹp gắp hoặc đũa thủy tinh, ống cuốn sợi, găng tay và kính bảo hộ.',principle:'Trùng ngưng bề mặt (trùng ngưng tại mặt phân cách): n H₂N–[CH₂]₆–NH₂ + n ClOC–[CH₂]₄–COCl → [–NH–[CH₂]₆–NH–CO–[CH₂]₄–CO–]ₙ + 2n HCl. Polymer chỉ tạo thành ở mặt phân cách hai lớp dung dịch không trộn lẫn; kéo màng polymer lên, monomer mới khuếch tán tới mặt phân cách nên sợi tạo thành liên tục. Mắt xích nylon-6,6 có M = 226 g/mol; NaOH trong lớp nước trung hòa HCl sinh ra.',steps:'Rót dung dịch hexamethylenediamine (lớp nước, ở dưới) vào cốc → rót nhẹ dung dịch adipoyl chloride trong hexane lên trên thành lớp riêng → chờ màng polymer mỏng xuất hiện ở mặt phân cách → dùng kẹp gắp nhấc màng lên và kéo sợi đều tay, cuốn quanh ống cuốn sợi → rửa sợi bằng nước, để khô',observation:'Ở mặt phân cách xuất hiện màng trắng mỏng; nhấc màng lên kéo được sợi nylon trắng, dai, kéo dài liên tục chừng nào hai monomer còn gặp nhau ở mặt phân cách. Kéo càng đều sợi càng mảnh và dài.',safety:'Adipoyl chloride ăn mòn, phản ứng mạnh với nước sinh HCl; hexane dễ cháy, hexamethylenediamine và NaOH gây bỏng: giáo viên biểu diễn trong tủ hút, đeo găng tay và kính bảo hộ, không chạm tay trần vào sợi vừa kéo, thu gom dung dịch thừa vào bình chất thải hữu cơ.',param:{label:'Lượng mỗi monomer (hexamethylenediamine = adipoyl chloride)',min:1,max:10,step:1,value:5,unit:'mmol'},result:function(v){return `${v} mmol mỗi monomer tạo tối đa <b>${f(v*226/1000)} g nylon-6,6</b> (M mắt xích = 226 g/mol) và ${2*v} mmol HCl cần khoảng ${f(2*v*40/1000)} g NaOH trung hòa.`;}},
        {id:'hoa12-dot-soi-phan-biet',name:'Phân biệt tơ tằm, tơ nylon và sợi bông bằng cách đốt',subject:'Hóa học',grade:'12',kind:'flame',variants:[{id:'tam',label:'Tơ tằm'},{id:'nylon',label:'Tơ nylon'},{id:'bong',label:'Sợi bông'}],apparatus:'Đèn cồn, kẹp gắp kim loại, mẫu tơ tằm, mẫu tơ nylon, mẫu sợi bông, đĩa sứ hứng cặn, que đóm.',principle:'Tơ tằm là protein (polyamide thiên nhiên chứa nitrogen) nên khi đốt có mùi tóc cháy, vo viên giòn. Tơ nylon là polyamide tổng hợp: gặp lửa nóng chảy, co lại thành giọt cứng trước khi cháy. Sợi bông là cellulose (polysaccharide): cháy nhanh như giấy, mùi giấy cháy, tro mịn nhẹ. Bấm ba nút để so sánh hiện tượng của từng loại sợi.',steps:'Dùng kẹp gắp một nhúm sợi nhỏ đưa vào mép ngọn lửa đèn cồn → quan sát: sợi có nóng chảy/co lại không, cháy nhanh hay chậm → ngửi nhẹ mùi khói (phẩy tay đưa hơi về phía mũi) → để nguội, bóp nhẹ cặn trên đĩa sứ xem giòn hay cứng → lặp lại với hai loại sợi còn lại',observation:'Tơ tằm: cháy chậm, mùi tóc cháy, cặn vo viên đen giòn bóp vụn được. Tơ nylon: nóng chảy, co khỏi ngọn lửa, nhỏ giọt và đông thành hạt cứng, mùi nhựa nóng chảy. Sợi bông: bắt lửa cháy nhanh, mùi giấy cháy, còn tro xám mịn nhẹ.',safety:'Chỉ đốt nhúm sợi rất nhỏ, gắp bằng kẹp kim loại, hứng cặn trên đĩa sứ, tránh xa vật dễ cháy; nylon nóng chảy nhỏ giọt gây bỏng sâu nên không để giọt rơi vào da; không hít khói trực tiếp.',param:{label:'Tổng khối lượng ba mẫu sợi',min:0.1,max:1,step:0.1,value:0.3,unit:'g'},result:function(v){return `Chia ${f(v,1)} g thành ba mẫu khoảng <b>${f(v/3,2)} g mỗi loại</b> để đốt so sánh; mẫu càng nhỏ hiện tượng nóng chảy/cháy và mùi càng dễ quan sát an toàn.`;}},
        {id:'hoa12-pvc-beilstein',name:'Nhận biết PVC bằng thử nghiệm ngọn lửa dây đồng (Beilstein)',subject:'Hóa học',grade:'12',kind:'flame',apparatus:'Đèn cồn, dây đồng sạch có đầu vòng, mẫu nhựa PVC, kẹp gắp, đĩa sứ đựng mẫu, kính bảo hộ.',principle:'PVC là poly(vinyl chloride), mắt xích –[CH₂–CHCl]– (M = 62,5 g/mol) chứa khoảng 56,8% chlorine theo khối lượng. Thử nghiệm Beilstein: dây đồng nung sạch chạm vào mẫu chứa halogen rồi đưa lại vào ngọn lửa tạo hợp chất đồng của chlorine bay hơi, nhuộm ngọn lửa màu xanh lục đặc trưng. Lưu ý: Beilstein nhận biết halogen nói chung, không riêng PVC.',steps:'Nung đầu vòng dây đồng trên đèn cồn tới khi ngọn lửa không còn màu xanh (dây đã sạch) → để nguội bớt, chạm đầu vòng vào mẫu PVC cho một ít nhựa bám vào → đưa đầu vòng trở lại mép ngọn lửa → quan sát màu xanh lục bùng lên',observation:'Ngọn lửa chuyển màu xanh lục rõ rệt khi đầu dây đồng dính PVC được đưa vào lửa, chứng tỏ mẫu chứa chlorine (halogen). Dây đồng sạch không có mẫu thì ngọn lửa giữ màu thường.',safety:'Đốt PVC sinh khí HCl độc và khói kích ứng: chỉ thử lượng mẫu cực nhỏ, giáo viên biểu diễn nơi thoáng khí hoặc trong tủ hút, không hít khói, đeo kính bảo hộ; dây đồng rất nóng sau khi nung, để nguội trên đĩa sứ.',param:{label:'Khối lượng mẫu PVC',min:0.1,max:2,step:0.1,value:0.5,unit:'g'},result:function(v){return `${f(v,1)} g PVC chứa khoảng <b>${f(v*0.568)} g chlorine</b> (56,8% khối lượng, tương đương ${f(v/62.5*1000,1)} mmol mắt xích –CH₂–CHCl–).`;}}

    ];


    /* Thứ tự chương trình: gán chương cho từng thí nghiệm và sắp xếp danh mục
       theo Môn -> Lớp -> Chương -> trình tự bài học (sách giáo khoa hiện hành). */
    var VLAB_CHAPTERS = [
        ['Hóa học','10','Thực hành & kiến thức cơ bản',['hoa10-pha-dung-dich','hoa10-chi-thi','hoa10-thang-hoa-iodine']],
        ['Hóa học','10','Phản ứng oxi hóa – khử',['hoa10-zn-hcl','hoa10-dieu-che-o2']],
        ['Hóa học','10','Nguyên tố nhóm halogen',['hoa10-dieu-che-hcl','hoa10-cl2-tay-mau','hoa10-nhan-biet-halide']],
        ['Hóa học','10','Tốc độ phản ứng hóa học',['hoa10-toc-do-nhiet-do']],
        ['Hóa học','11','Cân bằng hóa học',['hoa11-can-bang-no2','hoa11-ph','hoa11-chuan-do']],
        ['Hóa học','11','Nitrogen, sulfur và carbon',['hoa11-nh3-hcl','hoa11-nhan-biet-nh4','hoa11-hno3-cu','hoa11-h2so4-duong','hoa11-so2-tay-mau','hoa11-nhan-biet-so4','hoa11-co2-voi']],
        ['Hóa học','11','Đại cương hóa học hữu cơ',['hoa11-chung-cat']],
        ['Hóa học','11','Hydrocarbon',['hoa11-methane-chay','hoa11-ethene-br2','hoa11-ethyne-agno3','hoa11-benzene-br2']],
        ['Hóa học','11','Dẫn xuất halogen – alcohol – phenol',['hoa11-ethanol-na','hoa11-glycerol-cuoh2','hoa11-phenol-br2']],
        ['Hóa học','12','Ester – Lipid',['hoa12-ester-hoa','hoa12-xa-phong']],
        ['Hóa học','12','Carbohydrate',['hoa12-glucose-cuoh2','hoa12-trang-bac','hoa12-saccharose-thuy-phan','hoa12-tinh-bot-iot']],
        ['Hóa học','12','Hợp chất chứa nitrogen',['hoa12-amino-acid-chi-thi','hoa12-aniline-br2','hoa12-biuret']],
        ['Hóa học','12','Polymer',['hoa12-keo-soi-nylon66','hoa12-dot-soi-phan-biet','hoa12-pvc-beilstein']],
        ['Hóa học','12','Pin điện và điện phân',['hoa12-pin-zn-cu','hoa12-dien-phan-cuso4','hoa12-dien-phan-nacl','hoa12-an-mon','hoa12-bao-ve-zn']],
        ['Hóa học','12','Đại cương về kim loại',['hoa12-fe-cuso4','hoa12-nhiet-nhom']],
        ['Hóa học','12','Kim loại kiềm, kiềm thổ và nhôm',['hoa12-na-nuoc','hoa12-cao-nuoc','hoa12-nhiet-phan-caco3','hoa12-al-naoh','hoa12-aloh3-luong-tinh']],
        ['Hóa học','12','Sắt, kim loại chuyển tiếp và phức chất',['hoa12-nhan-biet-fe','hoa12-phuc-cu-nh3','hoa12-cromat']],
        ['Vật lí','10','Động học',['li10-thang-deu','li10-roi-tu-do','li10-nem-ngang','li10-nem-xien']],
        ['Vật lí','10','Động lực học',['li10-newton-2','li10-hop-luc','li10-moment','li10-ma-sat']],
        ['Vật lí','10','Cơ học chất lưu',['li10-ap-suat-chat-long','li10-archimedes']],
        ['Vật lí','10','Năng lượng, công và công suất',['li10-cong-suat','li10-rong-roc','li10-bao-toan-co-nang']],
        ['Vật lí','10','Động lượng',['li10-dong-luong']],
        ['Vật lí','10','Biến dạng của vật rắn',['li10-hooke']],
        ['Vật lí','11','Dao động',['li11-lo-xo-dao-dong','li11-con-lac-don','li11-cong-huong-co']],
        ['Vật lí','11','Sóng',['li11-song-dung','li11-song-am','li11-giao-thoa-song-nuoc']],
        ['Vật lí','11','Điện trường',['li11-tu-dien']],
        ['Vật lí','11','Dòng điện, mạch điện',['li11-ohm','li11-mac-noi-tiep','li11-cong-suat-dien','li11-suat-dien-dong','li11-dien-tro-suat']],
        ['Vật lí','11','Từ trường',['li11-tu-truong-day','li11-luc-tu','li11-luc-lorentz']],
        ['Vật lí','11','Cảm ứng điện từ',['li11-cam-ung','li11-tu-cam','li11-may-phat-dien']],
        ['Vật lí','11','Quang hình học',['li11-khuc-xa','li11-chiet-suat','li11-thau-kinh','li11-lang-kinh']],
        ['Vật lí','12','Vật lí nhiệt',['li12-nhiet-dung','li12-nong-chay','li12-can-bang-nhiet']],
        ['Vật lí','12','Khí lí tưởng',['li12-boyle','li12-charles','li12-dang-tich']],
        ['Vật lí','12','Dòng điện xoay chiều',['li12-rlc','li12-bien-ap']],
        ['Vật lí','12','Sóng ánh sáng và lượng tử ánh sáng',['li12-giao-thoa','li12-quang-pho','li12-quang-dien']],
        ['Vật lí','12','Vật lí hạt nhân',['li12-phong-xa']],
    ];
    (function () {
        var rank = {}, chapOf = {}, n = 0;
        VLAB_CHAPTERS.forEach(function (g) {
            g[3].forEach(function (id) { rank[id] = n++; chapOf[id] = g[2]; });
        });
        window.VLCM_LAB_CATALOG.forEach(function (it) { it.chapter = chapOf[it.id] || ''; });
        window.VLCM_LAB_CATALOG.sort(function (a, b) {
            return (rank[a.id] === undefined ? 999 : rank[a.id]) - (rank[b.id] === undefined ? 999 : rank[b.id]);
        });
    })();

    function noAccent(s) {
        return String(s).toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/đ/g, 'd');
    }

    /* Lưới nút thí nghiệm nhóm theo môn; bấm nút gọi onOpen(item).
       data-name chứa tên thường + không dấu để lọc tìm kiếm. */

    /* Animation mở/đóng mượt cho mọi menu <details> trong hộp thí nghiệm */
    window.vlabAnimateMenus = function (root) {
        if (!root) return;
        root.querySelectorAll('details').forEach(function (d) {
            if (d.dataset.vlabAnim) return;
            d.dataset.vlabAnim = '1';
            var summary = d.querySelector(':scope > summary');
            if (!summary) return;
            summary.addEventListener('click', function (e) {
                e.preventDefault();
                if (d.dataset.animating) return;
                d.dataset.animating = '1';
                var startH = d.offsetHeight;
                if (!d.open) {
                    d.open = true;
                    var endH = d.offsetHeight;
                    d.style.overflow = 'hidden';
                    var anim = d.animate(
                        [{ height: startH + 'px', opacity: 0.6 }, { height: endH + 'px', opacity: 1 }],
                        { duration: 340, easing: 'cubic-bezier(.22,1,.36,1)' });
                    anim.onfinish = anim.oncancel = function () {
                        d.style.overflow = ''; delete d.dataset.animating;
                    };
                } else {
                    var sumH = summary.offsetHeight + 4;
                    d.style.overflow = 'hidden';
                    var anim2 = d.animate(
                        [{ height: startH + 'px', opacity: 1 }, { height: sumH + 'px', opacity: 0.6 }],
                        { duration: 300, easing: 'cubic-bezier(.4,0,.2,1)' });
                    anim2.onfinish = anim2.oncancel = function () {
                        d.open = false; d.style.overflow = ''; delete d.dataset.animating;
                    };
                }
            });
        });
    };

    window.renderLabCatalog = function (container, onOpen) {
        if (!container) return;
        container.innerHTML = '';
        ['Hóa học', 'Vật lí'].forEach(function (subject) {
            var list = window.VLCM_LAB_CATALOG.filter(function (it) { return it.subject === subject; });
            if (!list.length) return;
            var subj = document.createElement('details');
            subj.className = 'vlab-menu-subject';
            subj.open = subject === 'Hóa học';
            var sum = document.createElement('summary');
            sum.textContent = (subject === 'Hóa học' ? '🧪 ' : '⚛️ ') + subject + ' (' + list.length + ')';
            subj.appendChild(sum);
            ['10', '11', '12'].forEach(function (grade) {
                var items = list.filter(function (it) { return it.grade === grade; });
                if (!items.length) return;
                var g = document.createElement('details');
                g.className = 'vlab-menu-grade';
                g.open = false;
                var gs = document.createElement('summary');
                gs.textContent = 'Lớp ' + grade + ' (' + items.length + ')';
                g.appendChild(gs);
                var chapters = [];
                items.forEach(function (it) {
                    if (chapters.indexOf(it.chapter) < 0) chapters.push(it.chapter);
                });
                chapters.forEach(function (chapter) {
                    var cItems = items.filter(function (it) { return it.chapter === chapter; });
                    var ch = document.createElement('details');
                    ch.className = 'vlab-menu-chapter';
                    ch.open = false;
                    var cs = document.createElement('summary');
                    cs.textContent = chapter + ' (' + cItems.length + ')';
                    ch.appendChild(cs);
                    cItems.forEach(function (it) {
                    var b = document.createElement('button');
                    b.type = 'button';
                    b.className = 'vlab-cat-item';
                    b.dataset.name = it.name.toLowerCase() + ' ' + noAccent(it.name) + ' ' + noAccent(it.chapter || '') + ' lop ' + it.grade + ' ' + noAccent(subject);
                    b.textContent = it.name;
                    b.addEventListener('click', function () {
                        container.querySelectorAll('.vlab-cat-item.active').forEach(function (x) { x.classList.remove('active'); });
                        b.classList.add('active');
                        if (onOpen) onOpen(it);
                    });
                    ch.appendChild(b);
                    });
                    g.appendChild(ch);
                });
                subj.appendChild(g);
            });
            container.appendChild(subj);
        });
        if (window.vlabAnimateMenus) window.vlabAnimateMenus(container);
    };

    /* Vẽ animation theo kind; ratio = vị trí thanh trượt 0..1 để đổi mức độ hiện tượng.
       Phong cách minh họa khoa học: bối cảnh bàn thí nghiệm, dụng cụ đầy đủ,
       kính trong suốt có highlight, chất lỏng gradient, bọt/hơi chuyển động theo t. */
    /* ===== Vẽ cảnh thí nghiệm: thư viện thành phần + cảnh riêng từng bài =====
       Mỗi thí nghiệm vẽ đúng bộ dụng cụ của nó, nhãn từng bộ phận kèm đường chỉ,
       hiện tượng chạy trong bộ dụng cụ và đổi theo ratio thanh trượt. */
    var vlabHotspots = [];      /* điểm nóng của khung hình mới nhất */
    var vlabSelected = null;    /* {text} bộ phận đang được bấm chọn */
    function draw(ctx, W, H, kind, t, ratio, itemId, variant) {
        vlabHotspots = [];
        var placedLabels = [];
        var TABLE = H - 40;
        ratio = Math.max(0, Math.min(1, ratio));
        var R = ratio;
        /* Biến thể hiện tượng (nút bấm): vAmt(id) = mức hiện diện 0..1 của biến thể,
           nội suy mượt từ biến thể cũ sang mới trong ~0,65s khi học sinh bấm nút. */
        var VAR = variant ? variant.id : null;
        function vAmt(id) {
            if (!variant) return 0;
            var cur = variant.id === id ? 1 : 0;
            var prev = variant.prevId === id ? 1 : 0;
            var k = variant.k === undefined ? 1 : Math.max(0, Math.min(1, variant.k));
            return prev + (cur - prev) * k;
        }
        function rnd(n) { var v = Math.sin(n * 127.1 + 311.7) * 43758.5453; return v - Math.floor(v); }
        function lerp(a, b, k) { return a + (b - a) * k; }
        function mix(c1, c2, k) {
            /* Nhận cả '#rrggbb' lẫn 'rgb(r,g,b)'/'rgba(r,g,b,a)' để mix lồng nhau
               không sinh rgb(NaN,NaN,NaN) làm addColorStop ném lỗi trên trình duyệt thật. */
            function p(c) {
                c = String(c);
                if (c.charAt(0) === '#') return [parseInt(c.slice(1, 3), 16), parseInt(c.slice(3, 5), 16), parseInt(c.slice(5, 7), 16)];
                var m = c.match(/[\d.]+/g) || [0, 0, 0];
                return [parseFloat(m[0]) || 0, parseFloat(m[1]) || 0, parseFloat(m[2]) || 0];
            }
            var a = p(c1), b = p(c2);
            k = Math.max(0, Math.min(1, k || 0));
            return 'rgb(' + a.map(function (v, i) { return Math.round(lerp(v, b[i], k)); }).join(',') + ')';
        }
        /* nền + bàn */
        var bg = ctx.createLinearGradient(0, 0, 0, H);
        bg.addColorStop(0, '#f5faff'); bg.addColorStop(0.75, '#e7f1fd'); bg.addColorStop(1, '#d9e9fb');
        ctx.fillStyle = bg; ctx.fillRect(0, 0, W, H);
        var tg = ctx.createLinearGradient(0, TABLE, 0, H);
        tg.addColorStop(0, '#b08968'); tg.addColorStop(0.15, '#9c6644'); tg.addColorStop(1, '#7f5539');
        ctx.fillStyle = tg; ctx.fillRect(0, TABLE, W, H - TABLE);
        ctx.strokeStyle = 'rgba(90,55,25,.35)'; ctx.lineWidth = 1;
        for (var gi = 0; gi < 4; gi++) { ctx.beginPath(); ctx.moveTo(0, TABLE + 9 + gi * 9); ctx.lineTo(W, TABLE + 7 + gi * 9); ctx.stroke(); }
        ctx.fillStyle = 'rgba(255,255,255,.55)'; ctx.fillRect(0, TABLE, W, 2);

        function shadow(x, w) {
            ctx.save(); ctx.fillStyle = 'rgba(60,40,20,.22)';
            ctx.beginPath(); ctx.ellipse(x, TABLE + 6, w / 2, 6, 0, 0, 7); ctx.fill(); ctx.restore();
        }
        /* nhãn + đường chỉ */
        function label(text, x, y, tx, ty, align) {
            /* Không hiện chữ sẵn cho đỡ rối: chỉ đăng ký điểm nóng (chấm xanh),
               học sinh bấm vào mới hiện tên + tác dụng của bộ phận. */
            vlabHotspots.push({ text: String(text), x: tx, y: ty });
        }
        function txt(s, x, y, size, color, align, bold) {
            ctx.save(); ctx.font = (bold === false ? '' : 'bold ') + (size || 12) + 'px system-ui';
            ctx.fillStyle = color || '#1e3a8a'; ctx.textAlign = align || 'center'; ctx.textBaseline = 'middle';
            ctx.fillText(s, x, y); ctx.restore();
        }
        function line(x1, y1, x2, y2, color, w, dash) {
            ctx.save(); ctx.strokeStyle = color || '#334155'; ctx.lineWidth = w || 2;
            if (dash) ctx.setLineDash(dash);
            ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x2, y2); ctx.stroke(); ctx.restore();
        }
        function arrow(x1, y1, x2, y2, color, w) {
            var a = Math.atan2(y2 - y1, x2 - x1);
            line(x1, y1, x2, y2, color, w || 2.5);
            ctx.save(); ctx.fillStyle = color || '#334155'; ctx.beginPath();
            ctx.moveTo(x2, y2);
            ctx.lineTo(x2 - 9 * Math.cos(a - 0.42), y2 - 9 * Math.sin(a - 0.42));
            ctx.lineTo(x2 - 9 * Math.cos(a + 0.42), y2 - 9 * Math.sin(a + 0.42));
            ctx.closePath(); ctx.fill(); ctx.restore();
        }
        var GLASS = 'rgba(100,140,180,.95)';
        function glassStroke() { ctx.strokeStyle = GLASS; ctx.lineWidth = 2.6; ctx.stroke(); }
        function liquidGrad(x, y, h, cTop, cBot) {
            var g = ctx.createLinearGradient(0, y, 0, y + h);
            g.addColorStop(0, cTop); g.addColorStop(1, cBot); return g;
        }
        /* cốc thủy tinh: (x,y) góc trên trái */
        function beaker(x, y, w, h, frac, cTop, cBot, bubbles) {
            shadow(x + w / 2, w + 16);
            if (frac > 0) {
                var lh = h * frac, ly = y + h - lh;
                ctx.save(); ctx.beginPath();
                ctx.moveTo(x + 3, y); ctx.lineTo(x + 9, y + h - 3); ctx.lineTo(x + w - 9, y + h - 3); ctx.lineTo(x + w - 3, y);
                ctx.closePath(); ctx.clip();
                ctx.fillStyle = liquidGrad(x, ly, lh, cTop, cBot);
                ctx.beginPath(); ctx.moveTo(x, ly + Math.sin(t * 3) * 1.6);
                for (var px = x; px <= x + w; px += 8) ctx.lineTo(px, ly + Math.sin(t * 3 + px / 22) * 1.8);
                ctx.lineTo(x + w, y + h); ctx.lineTo(x, y + h); ctx.closePath(); ctx.fill();
                if (bubbles) bubbleField(x + 12, ly + 4, w - 24, lh - 8, bubbles);
                ctx.restore();
            }
            ctx.beginPath();
            ctx.moveTo(x, y); ctx.lineTo(x + 7, y + h); ctx.quadraticCurveTo(x + 8, y + h + 2, x + 14, y + h + 2);
            ctx.lineTo(x + w - 14, y + h + 2); ctx.quadraticCurveTo(x + w - 8, y + h + 2, x + w - 7, y + h);
            ctx.lineTo(x + w, y); glassStroke();
            line(x - 3, y, x + w + 3, y, GLASS, 3);
            ctx.save(); ctx.strokeStyle = 'rgba(255,255,255,.75)'; ctx.lineWidth = 4;
            ctx.beginPath(); ctx.moveTo(x + 12, y + 12); ctx.lineTo(x + 16, y + h - 16); ctx.stroke(); ctx.restore();
            ctx.save(); ctx.strokeStyle = 'rgba(100,140,180,.5)'; ctx.lineWidth = 1.4;
            for (var m = 1; m <= 3; m++) { var my = y + h * m / 4; line(x + w - 20, my, x + w - 11, my, 'rgba(100,140,180,.5)', 1.4); }
            ctx.restore();
            return y + h - h * frac;
        }
        function bubbleField(x, y, w, h, n) {
            if (h < 8) return;
            ctx.save();
            for (var i = 0; i < n; i++) {
                var sp = 0.25 + rnd(i * 3) * 0.5;
                var prog = (rnd(i * 7) + t * sp) % 1;
                var bx = x + rnd(i * 13) * w + Math.sin(t * 4 + i) * 2;
                var by = y + h - prog * h;
                var br = 1.6 + prog * 3.4 + rnd(i) * 1.6;
                ctx.strokeStyle = 'rgba(255,255,255,.85)'; ctx.lineWidth = 1.2;
                ctx.beginPath(); ctx.arc(bx, by, br, 0, 7); ctx.stroke();
                ctx.fillStyle = 'rgba(255,255,255,.35)'; ctx.beginPath(); ctx.arc(bx - br * 0.3, by - br * 0.3, br * 0.35, 0, 7); ctx.fill();
            }
            ctx.restore();
        }
        function steam(x, y, n, spread) {
            ctx.save();
            for (var i = 0; i < (n || 6); i++) {
                var prog = (rnd(i * 11) + t * 0.35) % 1;
                var sx = x + (rnd(i * 5) - 0.5) * (spread || 40) + Math.sin(t * 2 + i * 2) * 6 * prog;
                var sy = y - prog * 52;
                ctx.fillStyle = 'rgba(255,255,255,' + (0.5 * (1 - prog)) + ')';
                ctx.beginPath(); ctx.arc(sx, sy, 4 + prog * 9, 0, 7); ctx.fill();
            }
            ctx.restore();
        }
        /* ống nghiệm đứng: tâm miệng (x,y), dài h */
        function testTube(x, y, w, h, frac, cTop, cBot, bubbles) {
            ctx.save();
            ctx.beginPath();
            ctx.moveTo(x - w / 2, y); ctx.lineTo(x - w / 2, y + h - w / 2);
            ctx.arc(x, y + h - w / 2, w / 2, Math.PI, 0, true);
            ctx.lineTo(x + w / 2, y); ctx.closePath();
            ctx.clip();
            ctx.fillStyle = 'rgba(224,242,254,.35)'; ctx.fillRect(x - w / 2, y, w, h);
            if (frac > 0) {
                var lh = h * frac, ly = y + h - lh;
                ctx.fillStyle = liquidGrad(x, ly, lh, cTop, cBot);
                ctx.fillRect(x - w / 2, ly, w, lh);
                if (bubbles) bubbleField(x - w / 2 + 5, ly + 3, w - 10, lh - 6, bubbles);
            }
            ctx.restore();
            ctx.beginPath();
            ctx.moveTo(x - w / 2, y); ctx.lineTo(x - w / 2, y + h - w / 2);
            ctx.arc(x, y + h - w / 2, w / 2, Math.PI, 0, true);
            ctx.lineTo(x + w / 2, y); glassStroke();
            line(x - w / 2 - 3, y, x + w / 2 + 3, y, GLASS, 3);
            ctx.save(); ctx.strokeStyle = 'rgba(255,255,255,.8)'; ctx.lineWidth = 3.4;
            ctx.beginPath(); ctx.moveTo(x - w / 2 + 6, y + 12); ctx.lineTo(x - w / 2 + 6, y + h - 24); ctx.stroke(); ctx.restore();
        }
        /* bình tam giác */
        function erlenmeyer(x, baseY, w, h, frac, cTop, cBot, bubbles) {
            shadow(x, w + 14);
            var neckW = w * 0.34, neckH = h * 0.34;
            function path() {
                ctx.beginPath();
                ctx.moveTo(x - neckW / 2, baseY - h); ctx.lineTo(x - neckW / 2, baseY - h + neckH);
                ctx.lineTo(x - w / 2, baseY - 4); ctx.quadraticCurveTo(x - w / 2, baseY, x - w / 2 + 8, baseY);
                ctx.lineTo(x + w / 2 - 8, baseY); ctx.quadraticCurveTo(x + w / 2, baseY, x + w / 2, baseY - 4);
                ctx.lineTo(x + neckW / 2, baseY - h + neckH); ctx.lineTo(x + neckW / 2, baseY - h);
            }
            ctx.save(); path(); ctx.clip();
            ctx.fillStyle = 'rgba(224,242,254,.3)'; ctx.fillRect(x - w / 2, baseY - h, w, h);
            if (frac > 0) {
                var lh = h * 0.62 * frac, ly = baseY - lh;
                ctx.fillStyle = liquidGrad(x, ly, lh, cTop, cBot);
                ctx.fillRect(x - w / 2, ly + Math.sin(t * 2.6) * 1.4, w, lh);
                if (bubbles) bubbleField(x - w / 3, ly + 4, w * 0.66, lh - 8, bubbles);
            }
            ctx.restore(); path(); glassStroke();
            line(x - neckW / 2 - 3, baseY - h, x + neckW / 2 + 3, baseY - h, GLASS, 3);
            ctx.save(); ctx.strokeStyle = 'rgba(255,255,255,.7)'; ctx.lineWidth = 3.4;
            ctx.beginPath(); ctx.moveTo(x - neckW / 2 + 5, baseY - h + 8); ctx.lineTo(x - w / 2 + 13, baseY - 14); ctx.stroke(); ctx.restore();
        }
        /* bình cầu đáy tròn: tâm cầu (x,y) bán kính r, cổ cao neckH */
        function roundFlask(x, y, r, neckH, frac, cTop, cBot, bubbles) {
            ctx.save();
            ctx.beginPath(); ctx.arc(x, y, r, 0, 7); ctx.clip();
            ctx.fillStyle = 'rgba(224,242,254,.3)'; ctx.fillRect(x - r, y - r, r * 2, r * 2);
            if (frac > 0) {
                var lh = r * 2 * frac, ly = y + r - lh;
                ctx.fillStyle = liquidGrad(x, ly, lh, cTop, cBot);
                ctx.beginPath(); ctx.moveTo(x - r, ly + Math.sin(t * 3.4) * 2);
                for (var px = x - r; px <= x + r; px += 8) ctx.lineTo(px, ly + Math.sin(t * 3.4 + px / 18) * 2.2);
                ctx.lineTo(x + r, y + r); ctx.lineTo(x - r, y + r); ctx.closePath(); ctx.fill();
                if (bubbles) bubbleField(x - r * 0.7, ly + 5, r * 1.4, lh - 10, bubbles);
            }
            ctx.restore();
            ctx.beginPath(); ctx.arc(x, y, r, 0, 7); glassStroke();
            var nw = r * 0.42;
            ctx.fillStyle = 'rgba(224,242,254,.28)';
            ctx.fillRect(x - nw / 2, y - r - neckH + 8, nw, neckH);
            line(x - nw / 2, y - r - neckH + 8, x - nw / 2, y - r + 12, GLASS, 2.6);
            line(x + nw / 2, y - r - neckH + 8, x + nw / 2, y - r + 12, GLASS, 2.6);
            line(x - nw / 2 - 3, y - r - neckH + 8, x + nw / 2 + 3, y - r - neckH + 8, GLASS, 3);
            ctx.save(); ctx.strokeStyle = 'rgba(255,255,255,.8)'; ctx.lineWidth = 4;
            ctx.beginPath(); ctx.arc(x, y, r - 7, Math.PI * 1.08, Math.PI * 1.42); ctx.stroke(); ctx.restore();
            return { mouthY: y - r - neckH + 8, neckW: nw };
        }
        /* giá đỡ + kẹp */
        function stand(x, topY, baseY) {
            baseY = baseY === undefined ? TABLE : baseY;
            shadow(x + 26, 110);
            ctx.save();
            var g = ctx.createLinearGradient(x - 46, 0, x + 70, 0);
            g.addColorStop(0, '#475569'); g.addColorStop(0.5, '#94a3b8'); g.addColorStop(1, '#334155');
            ctx.fillStyle = g;
            ctx.beginPath();
            if (ctx.roundRect) ctx.roundRect(x - 48, baseY - 9, 122, 10, 4); else ctx.rect(x - 48, baseY - 9, 122, 10);
            ctx.fill();
            ctx.fillRect(x - 4, topY, 8, baseY - topY - 6);
            ctx.fillStyle = '#cbd5e1'; ctx.fillRect(x - 1.5, topY, 3, baseY - topY - 6);
            ctx.restore();
        }
        function clampArm(x, y, toX) {
            ctx.save();
            ctx.fillStyle = '#334155'; ctx.fillRect(x - 9, y - 8, 18, 16);
            ctx.strokeStyle = '#475569'; ctx.lineWidth = 6;
            ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(toX, y); ctx.stroke();
            ctx.strokeStyle = '#94a3b8'; ctx.lineWidth = 2;
            ctx.beginPath(); ctx.moveTo(x, y - 2); ctx.lineTo(toX, y - 2); ctx.stroke();
            ctx.restore();
        }
        function clampJaw(x, y, w) {
            ctx.save(); ctx.strokeStyle = '#b45309'; ctx.lineWidth = 5;
            ctx.beginPath(); ctx.arc(x, y, w / 2 + 3, 0.5, Math.PI - 0.5); ctx.stroke();
            ctx.beginPath(); ctx.arc(x, y, w / 2 + 3, Math.PI + 0.5, Math.PI * 2 - 0.5); ctx.stroke();
            ctx.restore();
        }
        /* đèn cồn với ngọn lửa; (x, baseY) đáy đèn, heat 0..1 */
        function alcoholLamp(x, baseY, heat) {
            heat = heat === undefined ? 0.75 : heat;
            shadow(x, 76);
            var fh = 34 + heat * 30;
            var fy = baseY - 44;
            var layers = [['rgba(234,88,12,.5)', 1], ['rgba(249,115,22,.75)', 0.76], ['rgba(250,204,21,.92)', 0.52], ['rgba(254,249,195,.97)', 0.3], ['rgba(96,165,250,.85)', 0.18]];
            layers.forEach(function (L, li) {
                var wob = Math.sin(t * 8.5 + li * 1.7) * (7 - li * 1.2);
                var fw = 34 * L[1] * (0.75 + heat * 0.45), hh = fh * L[1] * (1 + Math.sin(t * 11 + li * 2) * 0.07);
                ctx.beginPath();
                ctx.moveTo(x - fw / 2, fy);
                ctx.bezierCurveTo(x - fw * 0.62, fy - hh * 0.45, x - fw * 0.16 + wob * 0.5, fy - hh * 0.78, x + wob, fy - hh);
                ctx.bezierCurveTo(x + fw * 0.2 + wob * 0.5, fy - hh * 0.72, x + fw * 0.62, fy - hh * 0.42, x + fw / 2, fy);
                ctx.closePath(); ctx.fillStyle = L[0]; ctx.fill();
            });
            var lg = ctx.createLinearGradient(x - 36, 0, x + 36, 0);
            lg.addColorStop(0, 'rgba(186,230,253,.65)'); lg.addColorStop(0.5, 'rgba(224,242,254,.92)'); lg.addColorStop(1, 'rgba(125,211,252,.6)');
            ctx.beginPath();
            ctx.moveTo(x - 13, fy + 2); ctx.lineTo(x - 36, baseY - 6);
            ctx.quadraticCurveTo(x - 38, baseY, x - 28, baseY);
            ctx.lineTo(x + 28, baseY); ctx.quadraticCurveTo(x + 38, baseY, x + 36, baseY - 6);
            ctx.lineTo(x + 13, fy + 2); ctx.closePath();
            ctx.fillStyle = lg; ctx.fill(); glassStroke();
            ctx.fillStyle = 'rgba(56,189,248,.5)';
            ctx.beginPath(); ctx.ellipse(x, baseY - 6, 30, 5, 0, 0, Math.PI); ctx.fill();
            ctx.fillStyle = '#78350f'; ctx.fillRect(x - 3.5, fy - 3, 7, 9);
            return fy - fh;
        }
        function tripod(x, topY, baseY) {
            baseY = baseY === undefined ? TABLE : baseY;
            ctx.save(); ctx.strokeStyle = '#475569'; ctx.lineWidth = 5;
            line(x - 52, topY, x + 52, topY, '#475569', 6);
            line(x - 44, topY, x - 56, baseY, '#475569', 5);
            line(x + 44, topY, x + 56, baseY, '#475569', 5);
            ctx.restore();
        }
        /* nhiệt kế đứng tại x, bóng ở botY */
        function thermometer(x, topY, botY, frac, color) {
            ctx.save();
            ctx.fillStyle = 'rgba(255,255,255,.85)';
            ctx.strokeStyle = GLASS; ctx.lineWidth = 2;
            ctx.beginPath();
            if (ctx.roundRect) ctx.roundRect(x - 5, topY, 10, botY - topY, 5); else ctx.rect(x - 5, topY, 10, botY - topY);
            ctx.fill(); ctx.stroke();
            var colH = (botY - topY - 14) * Math.max(0.06, Math.min(1, frac));
            ctx.fillStyle = color || '#dc2626';
            ctx.fillRect(x - 2, botY - 8 - colH, 4, colH);
            ctx.beginPath(); ctx.arc(x, botY - 4, 8, 0, 7); ctx.fill();
            ctx.strokeStyle = 'rgba(100,140,180,.7)'; ctx.lineWidth = 1.2;
            for (var m = 0; m <= 5; m++) { var my = topY + 8 + m * (botY - topY - 22) / 5; line(x + 5, my, x + (m % 5 === 0 ? 13 : 10), my, 'rgba(100,140,180,.7)', 1.2); }
            ctx.restore();
        }
        /* buret: miệng trên (x, topY), khóa + đầu nhỏ ở botY; giọt rơi xuống dropToY */
        function burette(x, topY, botY, frac, color, dropToY) {
            ctx.save();
            ctx.fillStyle = 'rgba(224,242,254,.3)'; ctx.fillRect(x - 9, topY, 18, botY - topY - 26);
            var lh = (botY - topY - 30) * frac;
            ctx.fillStyle = color || 'rgba(125,211,252,.85)';
            ctx.fillRect(x - 7, botY - 28 - lh, 14, lh);
            ctx.strokeStyle = GLASS; ctx.lineWidth = 2.4;
            ctx.strokeRect(x - 9, topY, 18, botY - topY - 26);
            ctx.strokeStyle = 'rgba(71,105,140,.65)'; ctx.lineWidth = 1.1;
            for (var m = 0; m <= 10; m++) {
                var my = topY + 8 + m * (botY - topY - 44) / 10;
                line(x + 2, my, x + (m % 5 === 0 ? 9 : 6), my, 'rgba(71,105,140,.65)', 1.1);
            }
            ctx.fillStyle = '#0ea5e9';
            ctx.beginPath(); ctx.arc(x, botY - 18, 7, 0, 7); ctx.fill();
            line(x, botY - 18, x + 16, botY - 26, '#0369a1', 4);
            ctx.beginPath();
            ctx.moveTo(x - 5, botY - 12); ctx.lineTo(x + 5, botY - 12); ctx.lineTo(x, botY + 4); ctx.closePath();
            ctx.fillStyle = 'rgba(224,242,254,.8)'; ctx.fill(); glassStroke();
            if (dropToY && dropToY > botY + 8) {
                var prog = (t * 0.9) % 1;
                var dy = botY + 6 + prog * (dropToY - botY - 8);
                ctx.fillStyle = 'rgba(56,189,248,.9)';
                ctx.beginPath(); ctx.ellipse(x, dy, 3.4, 5, 0, 0, 7); ctx.fill();
            }
            ctx.restore();
        }
        function dropper(x, y, color, dropToY) {
            ctx.save();
            ctx.fillStyle = '#f472b6';
            ctx.beginPath(); ctx.ellipse(x, y - 34, 11, 14, 0, 0, 7); ctx.fill();
            ctx.strokeStyle = '#be185d'; ctx.lineWidth = 2; ctx.stroke();
            ctx.beginPath();
            ctx.moveTo(x - 6, y - 24); ctx.lineTo(x - 2.4, y + 22); ctx.lineTo(x + 2.4, y + 22); ctx.lineTo(x + 6, y - 24);
            ctx.closePath(); ctx.fillStyle = 'rgba(224,242,254,.55)'; ctx.fill(); glassStroke();
            ctx.fillStyle = color || 'rgba(56,189,248,.85)';
            ctx.beginPath(); ctx.moveTo(x - 4, y - 2); ctx.lineTo(x - 2, y + 20); ctx.lineTo(x + 2, y + 20); ctx.lineTo(x + 4, y - 2);
            ctx.closePath(); ctx.fill();
            if (dropToY) {
                var prog = (t * 0.8) % 1;
                ctx.beginPath(); ctx.ellipse(x, y + 26 + prog * (dropToY - y - 28), 3.2, 4.8, 0, 0, 7); ctx.fill();
            }
            ctx.restore();
        }
        /* ống sinh hàn nghiêng từ (x1,y1) tới (x2,y2): áo nước + nước vào dưới, ra trên */
        function condenser(x1, y1, x2, y2) {
            var a = Math.atan2(y2 - y1, x2 - x1), len = Math.hypot(x2 - x1, y2 - y1);
            ctx.save(); ctx.translate(x1, y1); ctx.rotate(a);
            /* áo nước */
            var jg = ctx.createLinearGradient(0, -17, 0, 17);
            jg.addColorStop(0, 'rgba(186,230,253,.55)'); jg.addColorStop(0.5, 'rgba(125,211,252,.75)'); jg.addColorStop(1, 'rgba(56,189,248,.6)');
            ctx.fillStyle = jg;
            ctx.beginPath();
            if (ctx.roundRect) ctx.roundRect(len * 0.14, -17, len * 0.72, 34, 12); else ctx.rect(len * 0.14, -17, len * 0.72, 34);
            ctx.fill(); ctx.strokeStyle = GLASS; ctx.lineWidth = 2.4; ctx.stroke();
            /* dòng nước trong áo */
            ctx.save(); ctx.beginPath(); ctx.rect(len * 0.14, -17, len * 0.72, 34); ctx.clip();
            ctx.strokeStyle = 'rgba(2,132,199,.55)'; ctx.lineWidth = 2.4;
            for (var i = 0; i < 7; i++) {
                var px = len * 0.16 + ((rnd(i * 3) + t * 0.22) % 1) * len * 0.68;
                ctx.beginPath(); ctx.moveTo(px, 9); ctx.quadraticCurveTo(px - 14, 0, px, -9); ctx.stroke();
            }
            ctx.restore();
            /* ống trong + hơi ngưng tụ */
            ctx.fillStyle = 'rgba(255,255,255,.5)'; ctx.fillRect(-4, -6, len + 8, 12);
            ctx.strokeStyle = GLASS; ctx.lineWidth = 2.2;
            line(-4, -6, len + 4, -6, GLASS, 2.2); line(-4, 6, len + 4, 6, GLASS, 2.2);
            for (var d = 0; d < 9; d++) {
                var prog = (rnd(d * 7) + t * 0.3) % 1;
                var dx = prog * len;
                ctx.fillStyle = 'rgba(56,189,248,' + (0.25 + prog * 0.65) + ')';
                ctx.beginPath(); ctx.arc(dx, 3.4, 1.8 + prog * 2.2, 0, 7); ctx.fill();
            }
            /* vòi nước: vào ở đầu thấp (phải), ra ở đầu cao (trái) */
            ctx.strokeStyle = '#0369a1'; ctx.lineWidth = 5;
            ctx.beginPath(); ctx.moveTo(len * 0.8, 15); ctx.lineTo(len * 0.8, 34); ctx.stroke();
            ctx.beginPath(); ctx.moveTo(len * 0.2, -15); ctx.lineTo(len * 0.2, -34); ctx.stroke();
            ctx.restore();
            /* mũi tên + nhãn nước vào/ra (tọa độ thật) */
            function pt(fx, fy) { return [x1 + Math.cos(a) * fx - Math.sin(a) * fy, y1 + Math.sin(a) * fx + Math.cos(a) * fy]; }
            var pin = pt(len * 0.8, 44), pin2 = pt(len * 0.8, 30);
            var pout = pt(len * 0.2, -30), pout2 = pt(len * 0.2, -46);
            arrow(pin[0], pin[1], pin2[0], pin2[1], '#0284c7', 3);
            arrow(pout[0], pout[1], pout2[0], pout2[1], '#0284c7', 3);
            label('Nước vào', pin[0] - 82, pin[1] + 6, pin[0], pin[1]);
            label('Nước ra', pout2[0] + 8, pout2[1] - 14, pout2[0], pout2[1]);
        }
        /* ống dẫn khí qua các điểm, hạt khí chạy dọc */
        function gasTube(pts, speed) {
            ctx.save();
            ctx.strokeStyle = 'rgba(100,140,180,.9)'; ctx.lineWidth = 7; ctx.lineJoin = 'round'; ctx.lineCap = 'round';
            ctx.beginPath(); ctx.moveTo(pts[0][0], pts[0][1]);
            for (var i = 1; i < pts.length; i++) ctx.lineTo(pts[i][0], pts[i][1]);
            ctx.stroke();
            ctx.strokeStyle = 'rgba(240,249,255,.95)'; ctx.lineWidth = 3.6;
            ctx.beginPath(); ctx.moveTo(pts[0][0], pts[0][1]);
            for (i = 1; i < pts.length; i++) ctx.lineTo(pts[i][0], pts[i][1]);
            ctx.stroke();
            /* hạt khí */
            var segs = [], total = 0;
            for (i = 1; i < pts.length; i++) {
                var L = Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]);
                segs.push(L); total += L;
            }
            for (var b = 0; b < 7; b++) {
                var d = ((rnd(b * 9) + t * (speed || 0.16)) % 1) * total;
                for (i = 0; i < segs.length; i++) {
                    if (d <= segs[i]) {
                        var k = segs[i] ? d / segs[i] : 0;
                        var bx = lerp(pts[i][0], pts[i + 1][0], k), by = lerp(pts[i][1], pts[i + 1][1], k);
                        ctx.fillStyle = 'rgba(56,189,248,.85)';
                        ctx.beginPath(); ctx.arc(bx, by, 2.6, 0, 7); ctx.fill();
                        break;
                    }
                    d -= segs[i];
                }
            }
            ctx.restore();
        }
        /* chậu nước + ống nghiệm úp thu khí */
        function troughCollect(x, gasFrac) {
            shadow(x, 170);
            var w = 168, h = 74, y = TABLE - h;
            ctx.save();
            ctx.beginPath();
            ctx.moveTo(x - w / 2, y); ctx.lineTo(x - w / 2 + 12, TABLE); ctx.lineTo(x + w / 2 - 12, TABLE); ctx.lineTo(x + w / 2, y);
            ctx.closePath(); ctx.clip();
            ctx.fillStyle = liquidGrad(x, y + 16, h, 'rgba(186,230,253,.95)', 'rgba(56,189,248,.9)');
            ctx.fillRect(x - w / 2, y + 16, w, h);
            bubbleField(x - 30, y + 24, 60, h - 30, 10);
            ctx.restore();
            ctx.beginPath();
            ctx.moveTo(x - w / 2, y); ctx.lineTo(x - w / 2 + 12, TABLE); ctx.lineTo(x + w / 2 - 12, TABLE); ctx.lineTo(x + w / 2, y);
            glassStroke(); line(x - w / 2 - 3, y, x + w / 2 + 3, y, GLASS, 3);
            /* ống úp */
            var tw = 40, th = 118, tx = x, ty = TABLE - th + 14;
            ctx.save();
            ctx.beginPath();
            ctx.moveTo(tx - tw / 2, ty + tw / 2); ctx.arc(tx, ty + tw / 2, tw / 2, Math.PI, 0);
            ctx.lineTo(tx + tw / 2, ty + th); ctx.lineTo(tx - tw / 2, ty + th); ctx.closePath(); ctx.clip();
            ctx.fillStyle = 'rgba(224,242,254,.4)'; ctx.fillRect(tx - tw / 2, ty, tw, th);
            var gh = th * 0.72 * gasFrac;
            ctx.fillStyle = 'rgba(255,255,255,.92)'; ctx.fillRect(tx - tw / 2, ty, tw, gh);
            ctx.fillStyle = 'rgba(56,189,248,.75)'; ctx.fillRect(tx - tw / 2, ty + gh, tw, th - gh);
            bubbleField(tx - 14, ty + gh, 28, th - gh - 8, 7);
            ctx.restore();
            ctx.beginPath();
            ctx.moveTo(tx - tw / 2, ty + tw / 2); ctx.arc(tx, ty + tw / 2, tw / 2, Math.PI, 0);
            ctx.lineTo(tx + tw / 2, ty + th); glassStroke();
            return { tubeX: tx, tubeTopY: ty, mouthY: ty + th };
        }
        function funnel(x, y, w) {
            ctx.save();
            ctx.beginPath();
            ctx.moveTo(x - w / 2, y); ctx.lineTo(x - 5, y + w * 0.42); ctx.lineTo(x - 5, y + w * 0.42 + 34);
            ctx.lineTo(x + 5, y + w * 0.42 + 34); ctx.lineTo(x + 5, y + w * 0.42); ctx.lineTo(x + w / 2, y);
            ctx.closePath(); ctx.fillStyle = 'rgba(224,242,254,.45)'; ctx.fill(); glassStroke();
            ctx.restore();
        }
        function volumetric(x, baseY, h, frac, color) {
            shadow(x, 84);
            var bw = 74, bh = h * 0.58;
            ctx.save();
            ctx.beginPath();
            ctx.moveTo(x - 11, baseY - h); ctx.lineTo(x - 11, baseY - bh - 16);
            ctx.quadraticCurveTo(x - bw / 2, baseY - bh + 6, x - bw / 2, baseY - bh * 0.45);
            ctx.quadraticCurveTo(x - bw / 2, baseY, x, baseY);
            ctx.quadraticCurveTo(x + bw / 2, baseY, x + bw / 2, baseY - bh * 0.45);
            ctx.quadraticCurveTo(x + bw / 2, baseY - bh + 6, x + 11, baseY - bh - 16);
            ctx.lineTo(x + 11, baseY - h); ctx.closePath(); ctx.clip();
            ctx.fillStyle = 'rgba(224,242,254,.3)'; ctx.fillRect(x - bw / 2, baseY - h, bw, h);
            var lh = bh * frac;
            ctx.fillStyle = color || 'rgba(125,211,252,.85)';
            ctx.fillRect(x - bw / 2, baseY - lh, bw, lh);
            ctx.restore();
            ctx.beginPath();
            ctx.moveTo(x - 11, baseY - h); ctx.lineTo(x - 11, baseY - bh - 16);
            ctx.quadraticCurveTo(x - bw / 2, baseY - bh + 6, x - bw / 2, baseY - bh * 0.45);
            ctx.quadraticCurveTo(x - bw / 2, baseY, x, baseY);
            ctx.quadraticCurveTo(x + bw / 2, baseY, x + bw / 2, baseY - bh * 0.45);
            ctx.quadraticCurveTo(x + bw / 2, baseY - bh + 6, x + 11, baseY - bh - 16);
            ctx.lineTo(x + 11, baseY - h); glassStroke();
            line(x - 16, baseY - h + 26, x + 16, baseY - h + 26, '#dc2626', 2.4);
        }
        function balance(x, baseY, load) {
            shadow(x, 150);
            ctx.save();
            ctx.fillStyle = '#334155';
            ctx.beginPath();
            if (ctx.roundRect) ctx.roundRect(x - 62, baseY - 34, 124, 34, 8); else ctx.rect(x - 62, baseY - 34, 124, 34);
            ctx.fill();
            ctx.fillStyle = '#e0f2fe';
            ctx.beginPath();
            if (ctx.roundRect) ctx.roundRect(x + 8, baseY - 27, 46, 20, 4); else ctx.rect(x + 8, baseY - 27, 46, 20);
            ctx.fill();
            txt(load, x + 31, baseY - 16, 12, '#0369a1');
            ctx.fillStyle = '#94a3b8'; ctx.fillRect(x - 54, baseY - 42, 92, 8);
            ctx.restore();
        }
        function ruler(x, y, len, vertical) {
            ctx.save(); ctx.translate(x, y); if (vertical) ctx.rotate(Math.PI / 2);
            ctx.fillStyle = '#fde68a'; ctx.fillRect(0, -8, len, 16);
            ctx.strokeStyle = '#b45309'; ctx.lineWidth = 1.4; ctx.strokeRect(0, -8, len, 16);
            ctx.strokeStyle = '#92400e'; ctx.lineWidth = 1;
            for (var m = 0; m <= len; m += 10) { line(m, -8, m, m % 50 === 0 ? 2 : -2, '#92400e', 1); }
            ctx.restore();
        }
        function stopwatch(x, y, labelText) {
            ctx.save();
            ctx.fillStyle = '#1e293b'; ctx.beginPath(); ctx.arc(x, y, 27, 0, 7); ctx.fill();
            ctx.fillStyle = '#f8fafc'; ctx.beginPath(); ctx.arc(x, y, 22, 0, 7); ctx.fill();
            var a = -Math.PI / 2 + (t % 6) / 6 * Math.PI * 2;
            line(x, y, x + Math.cos(a) * 17, y + Math.sin(a) * 17, '#dc2626', 2.4);
            ctx.fillStyle = '#1e293b'; ctx.beginPath(); ctx.arc(x, y, 3, 0, 7); ctx.fill();
            ctx.fillRect(x - 6, y - 36, 12, 9);
            txt(labelText || 'bấm giờ', x, y + 40, 10.5, '#334155');
            ctx.restore();
        }
        function precipitate(x, baseY, w, frac, color) {
            var h = 4 + frac * 20;
            ctx.save(); ctx.fillStyle = color;
            ctx.beginPath();
            ctx.moveTo(x - w / 2, baseY);
            for (var px = -w / 2; px <= w / 2; px += 7) {
                ctx.lineTo(x + px, baseY - h * (0.55 + 0.45 * Math.cos(px / w * Math.PI)) - rnd(px + 50) * 2.4);
            }
            ctx.lineTo(x + w / 2, baseY); ctx.closePath(); ctx.fill();
            for (var i = 0; i < 14 * frac; i++) {
                var prog = (rnd(i * 7) + t * 0.12) % 1;
                ctx.fillStyle = color; ctx.globalAlpha = 0.75;
                ctx.beginPath(); ctx.arc(x + (rnd(i * 3) - 0.5) * w * 0.85, baseY - h - prog * 34, 1.8, 0, 7); ctx.fill();
            }
            ctx.restore();
        }
        function solidChunks(x, baseY, n, color, shrink) {
            ctx.save();
            for (var i = 0; i < n; i++) {
                var s = (7 + rnd(i * 7) * 8) * (1 - (shrink || 0) * 0.55);
                var px = x + (i - (n - 1) / 2) * 17 + rnd(i) * 5;
                ctx.fillStyle = color; ctx.strokeStyle = 'rgba(51,65,85,.55)'; ctx.lineWidth = 1.2;
                ctx.beginPath();
                ctx.moveTo(px - s, baseY); ctx.lineTo(px - s * 0.4, baseY - s); ctx.lineTo(px + s * 0.6, baseY - s * 0.8);
                ctx.lineTo(px + s, baseY); ctx.closePath(); ctx.fill(); ctx.stroke();
            }
            ctx.restore();
        }
        /* ---------- thành phần Vật lí ---------- */
        function meterDial(x, y, r, frac, unit, name) {
            ctx.save();
            shadow(x, r * 2 + 10);
            ctx.fillStyle = '#f8fafc'; ctx.strokeStyle = '#334155'; ctx.lineWidth = 2.6;
            ctx.beginPath();
            if (ctx.roundRect) ctx.roundRect(x - r, y - r, r * 2, r * 1.72, 10); else ctx.rect(x - r, y - r, r * 2, r * 1.72);
            ctx.fill(); ctx.stroke();
            for (var m = 0; m <= 10; m++) {
                var a = Math.PI * (0.82 + m / 10 * 1.36);
                line(x + Math.cos(a) * r * 0.62, y + Math.sin(a) * r * 0.62,
                     x + Math.cos(a) * r * (m % 5 === 0 ? 0.8 : 0.72), y + Math.sin(a) * r * (m % 5 === 0 ? 0.8 : 0.72), '#64748b', 1.4);
            }
            var na = Math.PI * (0.82 + Math.max(0, Math.min(1, frac)) * 1.36) + Math.sin(t * 9) * 0.012;
            line(x, y, x + Math.cos(na) * r * 0.74, y + Math.sin(na) * r * 0.74, '#dc2626', 2.6);
            ctx.fillStyle = '#1e293b'; ctx.beginPath(); ctx.arc(x, y, 4, 0, 7); ctx.fill();
            txt(unit, x, y + r * 0.52, 12, '#1e3a8a');
            if (name) txt(name, x, y + r * 0.95, 10.5, '#475569');
            ctx.restore();
        }
        function batteryPack(x, y, volts) {
            ctx.save(); shadow(x, 92);
            ctx.fillStyle = '#1e40af';
            ctx.beginPath();
            if (ctx.roundRect) ctx.roundRect(x - 42, y - 24, 84, 48, 8); else ctx.rect(x - 42, y - 24, 84, 48);
            ctx.fill();
            ctx.fillStyle = '#facc15'; ctx.fillRect(x - 42, y - 24, 84, 13);
            txt('NGUỒN ' + (volts || ''), x, y + 6, 11.5, '#fff');
            ctx.fillStyle = '#dc2626'; ctx.beginPath(); ctx.arc(x - 24, y - 30, 7, 0, 7); ctx.fill();
            ctx.fillStyle = '#1e293b'; ctx.beginPath(); ctx.arc(x + 24, y - 30, 7, 0, 7); ctx.fill();
            txt('+', x - 24, y - 30, 12, '#fff'); txt('−', x + 24, y - 30, 12, '#fff');
            ctx.restore();
            return { plus: [x - 24, y - 30], minus: [x + 24, y - 30] };
        }
        function wire(pts, color, electrons) {
            ctx.save(); ctx.strokeStyle = color || '#334155'; ctx.lineWidth = 3;
            ctx.lineJoin = 'round'; ctx.beginPath();
            ctx.moveTo(pts[0][0], pts[0][1]);
            for (var i = 1; i < pts.length; i++) ctx.lineTo(pts[i][0], pts[i][1]);
            ctx.stroke();
            if (electrons) {
                var segs = [], total = 0;
                for (i = 1; i < pts.length; i++) { var L = Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]); segs.push(L); total += L; }
                for (var b = 0; b < 10; b++) {
                    var d = ((b / 10 + t * 0.14) % 1) * total;
                    for (i = 0; i < segs.length; i++) {
                        if (d <= segs[i]) {
                            var k = segs[i] ? d / segs[i] : 0;
                            ctx.fillStyle = '#f59e0b';
                            ctx.beginPath(); ctx.arc(lerp(pts[i][0], pts[i + 1][0], k), lerp(pts[i][1], pts[i + 1][1], k), 3, 0, 7); ctx.fill();
                            break;
                        }
                        d -= segs[i];
                    }
                }
            }
            ctx.restore();
        }
        function resistorBox(x, y, name) {
            ctx.save();
            ctx.fillStyle = '#fef3c7'; ctx.strokeStyle = '#b45309'; ctx.lineWidth = 2.4;
            ctx.beginPath();
            if (ctx.roundRect) ctx.roundRect(x - 34, y - 15, 68, 30, 6); else ctx.rect(x - 34, y - 15, 68, 30);
            ctx.fill(); ctx.stroke();
            ctx.strokeStyle = '#92400e'; ctx.lineWidth = 2.2; ctx.beginPath();
            ctx.moveTo(x - 26, y);
            for (var i = 0; i < 6; i++) ctx.lineTo(x - 21 + i * 8.4, y + (i % 2 ? 7 : -7));
            ctx.lineTo(x + 26, y); ctx.stroke();
            if (name) txt(name, x, y + 28, 11, '#92400e');
            ctx.restore();
        }
        function bulbLamp(x, y, glow) {
            ctx.save();
            var g = ctx.createRadialGradient(x, y, 4, x, y, 62);
            g.addColorStop(0, 'rgba(253,224,71,' + (0.15 + glow * 0.75) + ')');
            g.addColorStop(1, 'rgba(253,224,71,0)');
            ctx.fillStyle = g; ctx.beginPath(); ctx.arc(x, y, 62, 0, 7); ctx.fill();
            ctx.beginPath(); ctx.arc(x, y, 25, 0, 7);
            ctx.fillStyle = mix('#e2e8f0', '#fde047', glow); ctx.fill();
            ctx.strokeStyle = '#92400e'; ctx.lineWidth = 2.4; ctx.stroke();
            ctx.strokeStyle = glow > 0.25 ? '#ea580c' : '#94a3b8'; ctx.lineWidth = 2.2;
            ctx.beginPath(); ctx.moveTo(x - 9, y + 14); ctx.lineTo(x - 5, y - 4); ctx.lineTo(x, y + 5); ctx.lineTo(x + 5, y - 4); ctx.lineTo(x + 9, y + 14); ctx.stroke();
            ctx.fillStyle = '#64748b'; ctx.fillRect(x - 10, y + 23, 20, 12);
            ctx.restore();
        }
        function springCoil(x, topY, len, w) {
            ctx.save(); ctx.strokeStyle = '#475569'; ctx.lineWidth = 3.4; ctx.lineJoin = 'round';
            ctx.beginPath(); ctx.moveTo(x, topY);
            var coils = 9;
            for (var i = 1; i <= coils * 2; i++) {
                ctx.lineTo(x + (i % 2 ? w : -w), topY + len * i / (coils * 2 + 1));
            }
            ctx.lineTo(x, topY + len); ctx.stroke();
            ctx.strokeStyle = 'rgba(255,255,255,.65)'; ctx.lineWidth = 1.2;
            ctx.beginPath(); ctx.moveTo(x - 2, topY + 4);
            for (i = 1; i <= coils * 2; i++) ctx.lineTo(x + (i % 2 ? w : -w) - 2, topY + len * i / (coils * 2 + 1));
            ctx.stroke(); ctx.restore();
        }
        function massBlock(x, y, w, h, text, color) {
            ctx.save(); shadow(x, w + 12);
            var g = ctx.createLinearGradient(x - w / 2, y, x + w / 2, y + h);
            g.addColorStop(0, color || '#93c5fd'); g.addColorStop(1, '#2563eb');
            ctx.fillStyle = g; ctx.strokeStyle = '#1e3a8a'; ctx.lineWidth = 2.2;
            ctx.beginPath();
            if (ctx.roundRect) ctx.roundRect(x - w / 2, y, w, h, 7); else ctx.rect(x - w / 2, y, w, h);
            ctx.fill(); ctx.stroke();
            txt(text || '', x, y + h / 2, 13, '#fff');
            ctx.restore();
        }
        function cart(x, y, color, text) {
            ctx.save(); shadow(x, 104);
            var g = ctx.createLinearGradient(x - 46, y - 34, x + 46, y);
            g.addColorStop(0, color || '#fca5a5'); g.addColorStop(1, '#dc2626');
            ctx.fillStyle = g; ctx.strokeStyle = '#7f1d1d'; ctx.lineWidth = 2.2;
            ctx.beginPath();
            if (ctx.roundRect) ctx.roundRect(x - 46, y - 36, 92, 30, 7); else ctx.rect(x - 46, y - 36, 92, 30);
            ctx.fill(); ctx.stroke();
            txt(text || '', x, y - 21, 12, '#fff');
            [-28, 28].forEach(function (dx) {
                ctx.fillStyle = '#1e293b'; ctx.beginPath(); ctx.arc(x + dx, y, 11, 0, 7); ctx.fill();
                ctx.fillStyle = '#cbd5e1'; ctx.beginPath(); ctx.arc(x + dx, y, 4.4, 0, 7); ctx.fill();
            });
            ctx.restore();
        }
        function track(x1, x2, y) {
            ctx.save();
            ctx.fillStyle = '#cbd5e1'; ctx.fillRect(x1, y + 10, x2 - x1, 10);
            ctx.strokeStyle = '#64748b'; ctx.lineWidth = 2; ctx.strokeRect(x1, y + 10, x2 - x1, 10);
            ctx.strokeStyle = 'rgba(100,116,139,.6)'; ctx.lineWidth = 1.2;
            for (var px = x1 + 14; px < x2; px += 26) line(px, y + 10, px, y + 20, 'rgba(100,116,139,.6)', 1.2);
            ctx.restore();
        }
        function photogate(x, y) {
            ctx.save();
            ctx.fillStyle = '#334155';
            ctx.fillRect(x - 22, y - 66, 9, 66); ctx.fillRect(x + 13, y - 66, 9, 66);
            ctx.fillRect(x - 22, y - 74, 44, 10);
            ctx.fillStyle = '#ef4444'; ctx.beginPath(); ctx.arc(x - 17, y - 40, 3.4, 0, 7); ctx.fill();
            line(x - 13, y - 40, x + 13, y - 40, 'rgba(239,68,68,.75)', 2, [4, 3]);
            ctx.restore();
        }
        function barMagnet(x, y, w, h, angle) {
            ctx.save(); ctx.translate(x, y); ctx.rotate(angle || 0); shadow(0, 0);
            ctx.fillStyle = '#dc2626'; ctx.fillRect(-w / 2, -h / 2, w / 2, h);
            ctx.fillStyle = '#2563eb'; ctx.fillRect(0, -h / 2, w / 2, h);
            ctx.strokeStyle = '#1e293b'; ctx.lineWidth = 2; ctx.strokeRect(-w / 2, -h / 2, w, h);
            txt('N', -w / 4, 0, 15, '#fff'); txt('S', w / 4, 0, 15, '#fff');
            ctx.restore();
        }
        function coilSpring(x, y, w, h, turns) {
            ctx.save(); ctx.strokeStyle = '#b45309'; ctx.lineWidth = 3.4;
            for (var i = 0; i < turns; i++) {
                ctx.beginPath();
                ctx.ellipse(x - w / 2 + w * (i + 0.5) / turns, y, w / turns * 0.62, h / 2, 0, 0, 7);
                ctx.stroke();
            }
            ctx.restore();
        }
        function convexLens(x, y, h) {
            ctx.save();
            var g = ctx.createLinearGradient(x - 14, y, x + 14, y);
            g.addColorStop(0, 'rgba(125,211,252,.35)'); g.addColorStop(0.5, 'rgba(224,242,254,.9)'); g.addColorStop(1, 'rgba(125,211,252,.35)');
            ctx.beginPath();
            ctx.moveTo(x, y - h / 2);
            ctx.quadraticCurveTo(x + 17, y, x, y + h / 2);
            ctx.quadraticCurveTo(x - 17, y, x, y - h / 2);
            ctx.closePath(); ctx.fillStyle = g; ctx.fill();
            ctx.strokeStyle = '#0284c7'; ctx.lineWidth = 2.6; ctx.stroke();
            line(x, y + h / 2, x, TABLE - 16, '#475569', 5);
            ctx.fillStyle = '#334155'; ctx.fillRect(x - 26, TABLE - 16, 52, 9);
            ctx.restore();
        }
        function screenBoard(x, y, h, glow) {
            ctx.save(); shadow(x, 40);
            ctx.fillStyle = mix('#f1f5f9', '#fef9c3', glow || 0);
            ctx.strokeStyle = '#64748b'; ctx.lineWidth = 2.4;
            ctx.fillRect(x - 6, y - h / 2, 12, h); ctx.strokeRect(x - 6, y - h / 2, 12, h);
            line(x, y + h / 2, x, TABLE - 14, '#475569', 5);
            ctx.fillStyle = '#334155'; ctx.fillRect(x - 24, TABLE - 14, 48, 9);
            ctx.restore();
        }
        function lightBox(x, y, color) {
            ctx.save(); shadow(x, 76);
            ctx.fillStyle = '#1e293b';
            ctx.beginPath();
            if (ctx.roundRect) ctx.roundRect(x - 34, y - 26, 68, 52, 9); else ctx.rect(x - 34, y - 26, 68, 52);
            ctx.fill();
            var g = ctx.createRadialGradient(x + 30, y, 2, x + 30, y, 20);
            g.addColorStop(0, '#fff'); g.addColorStop(0.5, color || '#fde047'); g.addColorStop(1, 'rgba(253,224,71,0)');
            ctx.fillStyle = g; ctx.beginPath(); ctx.arc(x + 30, y, 19, 0, 7); ctx.fill();
            txt('nguồn sáng', x - 4, y + 42, 10.5, '#334155');
            ctx.restore();
        }
        function rayLine(x1, y1, x2, y2, color) {
            ctx.save();
            ctx.strokeStyle = color; ctx.lineWidth = 2.6;
            ctx.shadowColor = color; ctx.shadowBlur = 6;
            ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x2, y2); ctx.stroke();
            var prog = (t * 0.55) % 1;
            ctx.fillStyle = '#fff';
            ctx.beginPath(); ctx.arc(lerp(x1, x2, prog), lerp(y1, y2, prog), 3, 0, 7); ctx.fill();
            ctx.restore();
        }
        function syringe(x, y, w, pistonK, particles) {
            ctx.save(); shadow(x + w / 2, w);
            ctx.fillStyle = 'rgba(224,242,254,.45)';
            ctx.fillRect(x, y - 34, w, 68);
            ctx.strokeStyle = GLASS; ctx.lineWidth = 2.6; ctx.strokeRect(x, y - 34, w, 68);
            ctx.strokeStyle = 'rgba(71,105,140,.6)'; ctx.lineWidth = 1.2;
            for (var m = 0; m <= 8; m++) line(x + 8 + m * (w - 16) / 8, y - 34, x + 8 + m * (w - 16) / 8, y - 24, 'rgba(71,105,140,.6)', 1.2);
            var px = x + 26 + pistonK * (w - 66);
            /* phân tử khí bên trái pít-tông */
            for (var i = 0; i < (particles || 22); i++) {
                var spanX = Math.max(18, px - x - 16), spanY = 52;
                var mx = x + 9 + Math.abs(((rnd(i * 7) * 200 + t * (26 + R * 46) * (0.7 + rnd(i))) % (spanX * 2)) - spanX);
                var my = y - 26 + Math.abs(((rnd(i * 13) * 160 + t * (22 + R * 40) * (0.7 + rnd(i * 3))) % (spanY * 2)) - spanY);
                ctx.fillStyle = '#dc2626'; ctx.beginPath(); ctx.arc(mx, my, 4.4, 0, 7); ctx.fill();
                ctx.fillStyle = 'rgba(255,255,255,.8)'; ctx.beginPath(); ctx.arc(mx - 1.4, my - 1.4, 1.5, 0, 7); ctx.fill();
            }
            ctx.fillStyle = '#64748b'; ctx.fillRect(px, y - 38, 15, 76);
            ctx.strokeStyle = '#334155'; ctx.lineWidth = 2; ctx.strokeRect(px, y - 38, 15, 76);
            line(px + 15, y, px + 58, y, '#475569', 7);
            ctx.fillStyle = '#334155'; ctx.fillRect(px + 56, y - 24, 10, 48);
            ctx.restore();
            return px;
        }
        function calorimeter(x, baseY, w, h, frac, cTop, cBot, bubbles) {
            shadow(x, w + 30);
            ctx.save();
            ctx.fillStyle = '#e2e8f0'; ctx.strokeStyle = '#64748b'; ctx.lineWidth = 2.6;
            ctx.beginPath();
            if (ctx.roundRect) ctx.roundRect(x - w / 2 - 12, baseY - h - 10, w + 24, h + 10, 10);
            else ctx.rect(x - w / 2 - 12, baseY - h - 10, w + 24, h + 10);
            ctx.fill(); ctx.stroke();
            ctx.fillStyle = '#cbd5e1'; ctx.fillRect(x - w / 2 - 12, baseY - h - 22, w + 24, 14);
            ctx.strokeRect(x - w / 2 - 12, baseY - h - 22, w + 24, 14);
            ctx.restore();
            beaker(x - w / 2, baseY - h, w, h, frac, cTop, cBot, bubbles);
        }
        function caption(s) {
            ctx.save();
            ctx.font = 'bold 16px system-ui';
            var w = ctx.measureText(s).width + 24;
            ctx.fillStyle = 'rgba(30,58,138,.88)';
            ctx.beginPath();
            if (ctx.roundRect) ctx.roundRect(W / 2 - w / 2, 6, w, 30, 15); else ctx.rect(W / 2 - w / 2, 6, w, 30);
            ctx.fill();
            txt(s, W / 2, 21, 16, '#fff');
            ctx.restore();
        }
        /* ---------- cảnh Hóa học ---------- */
        function sceneDistillation() {
            caption('Chưng cất: hơi ngưng tụ trong ống sinh hàn, hứng chất lỏng tinh khiết');
            /* toàn cảnh nâng lên + thu nhỏ: đáy dụng cụ ở BASE, cách mép dưới canvas
               đủ chỗ thấy trọn đèn cồn + ngọn lửa và bình hứng, không bị cắt */
            var BASE = TABLE - 28;
            stand(96, 58, BASE);
            var flaskX = 196, flaskY = 202, fr = 48;
            alcoholLamp(flaskX, BASE, 0.3 + R * 0.55);
            tripod(flaskX, BASE - 74, BASE);
            ctx.fillStyle = 'rgba(100,116,139,.85)';
            ctx.beginPath(); ctx.ellipse(flaskX, BASE - 76, 40, 6, 0, 0, 7); ctx.fill();
            var info = roundFlask(flaskX, flaskY, fr, 62, 0.52, 'rgba(251,191,36,.75)', 'rgba(217,119,6,.9)', Math.round(4 + R * 22));
            steam(flaskX, flaskY - fr - 52, Math.round(R * 7), 26);
            clampArm(96, 132, flaskX - 14); clampJaw(flaskX, 132, 28);
            /* nhiệt kế ở cổ bình, bầu ngang miệng ống nhánh */
            thermometer(flaskX + 2, 46, 126, 0.25 + R * 0.72);
            /* ống nhánh + sinh hàn nghiêng xuống bình hứng */
            var jx = flaskX + 16, jy = 112;
            gasTube([[jx, jy], [jx + 34, jy + 6]], 0.3);
            condenser(jx + 30, jy + 7, 448, 196);
            stand(464, 104, BASE);
            clampArm(464, 172, 442); clampJaw(434, 172, 24);
            /* đầu cong nhỏ giọt vào bình hứng */
            gasTube([[448, 196], [482, 214], [482, 234]], 0.3);
            var drip = (t * (0.5 + R)) % 1;
            ctx.fillStyle = 'rgba(56,189,248,.95)';
            ctx.beginPath(); ctx.ellipse(482, 238 + drip * 22, 3.6, 5.4, 0, 0, 7); ctx.fill();
            erlenmeyer(482, BASE, 96, 96, 0.18 + R * 0.55, 'rgba(186,230,253,.9)', 'rgba(56,189,248,.9)', 0);
            label('Giá đỡ + kẹp', 14, 84, 96, 118);
            label('Nhiệt kế', flaskX - 118, 42, flaskX + 2, 78);
            label('Bình cầu: hỗn hợp X', 24, 172, flaskX - 40, flaskY - 14);
            label('Đèn cồn', 52, BASE - 30, flaskX - 26, BASE - 18);
            /* nhãn sinh hàn dời sang phải để không đè nhãn "Nước ra" ở đầu trên */
            label('Ống sinh hàn', 436, 82, 404, 164, 'center');
            label('Bình hứng: hỗn hợp Y', 482, BASE + 12, 482, BASE - 30, 'center');
        }
        function sceneGasCollect(opts) {
            caption(opts.caption);
            stand(84, 78);
            /* ống nghiệm nghiêng kẹp trên giá, đèn cồn dưới đáy */
            var tx = 196, ty = 196;
            ctx.save(); ctx.translate(tx, ty); ctx.rotate(0.62);
            testTube(0, -118, 46, 150, 0.42, opts.cTop, opts.cBot, Math.round(4 + R * 18));
            solidChunks(0, 26, 4, opts.solid, R * 0.5);
            ctx.restore();
            clampArm(84, 158, tx - 34); clampJaw(tx - 26, 158, 40);
            alcoholLamp(150, TABLE, opts.heat === undefined ? 0.8 : opts.heat);
            /* nút + ống dẫn khí sang chậu nước */
            var mouthX = tx + Math.sin(0.62) * -118 * -1 - 68, mouthY = ty - 96;
            mouthX = 264; mouthY = 104;
            ctx.fillStyle = '#b45309';
            ctx.beginPath(); ctx.ellipse(mouthX - 8, mouthY + 8, 15, 10, 0.62, 0, 7); ctx.fill();
            var col = troughCollect(472, 0.15 + R * 0.8);
            gasTube([[mouthX, mouthY], [mouthX + 52, mouthY - 16], [col.tubeX + 26, mouthY - 16], [col.tubeX + 8, col.mouthY - 6]], 0.2);
            label(opts.tubeLabel, 18, 96, tx - 40, ty - 60);
            label('Đèn cồn', 40, TABLE - 30, 128, TABLE - 24);
            label('Ống dẫn khí', 330, 52, 372, 88, 'center');
            label('Ống úp thu khí ' + opts.gas, 472, 96, col.tubeX, col.tubeTopY + 16, 'center');
            label('Chậu nước', 540, TABLE - 96, 520, TABLE - 44);
        }
        function sceneTitration() {
            caption(vAmt('qua') > 0.5 ? 'Qua điểm cuối: phenolphtalein hồng nhạt bền' : 'Chưa tới điểm cuối: dung dịch chưa đổi màu');
            stand(150, 52);
            clampArm(150, 118, 262); clampJaw(278, 118, 24);
            var pink = VAR ? vAmt('qua') * (0.55 + R * 0.45) : Math.max(0, (R - 0.42) / 0.58);
            burette(278, 58, 196, 0.92 - R * 0.8, 'rgba(125,211,252,.9)', 252);
            erlenmeyer(278, TABLE, 128, 116, 0.62,
                mix('#bae6fd', '#f9a8d4', pink), mix('#38bdf8', '#ec4899', pink), Math.round(pink * 6));
            /* tay lắc: vệt chuyển động */
            ctx.save(); ctx.strokeStyle = 'rgba(100,116,139,.4)'; ctx.lineWidth = 2.4;
            ctx.beginPath(); ctx.arc(278, TABLE - 52, 82, Math.PI * 0.15, Math.PI * 0.4); ctx.stroke();
            ctx.beginPath(); ctx.arc(278, TABLE - 52, 82, Math.PI * 0.6, Math.PI * 0.85); ctx.stroke();
            ctx.restore();
            /* pipet + cốc NaOH bên cạnh */
            beaker(452, TABLE - 86, 96, 86, 0.66, 'rgba(186,230,253,.9)', 'rgba(56,189,248,.85)', 0);
            ctx.save(); ctx.translate(452, TABLE - 150); ctx.rotate(0.5);
            ctx.fillStyle = 'rgba(224,242,254,.6)'; ctx.fillRect(-4, -58, 8, 118); glassStroke();
            ctx.beginPath(); ctx.ellipse(0, -16, 11, 24, 0, 0, 7);
            ctx.fillStyle = 'rgba(125,211,252,.8)'; ctx.fill(); glassStroke();
            ctx.restore();
            label('Buret chứa NaOH', 300, 66, 287, 96);
            label('Khóa buret', 316, 160, 292, 178);
            label('Bình tam giác: HCl + phenolphtalein', 278, TABLE - 148, 250, TABLE - 70, 'center');
            label('Pipet', 512, TABLE - 196, 470, TABLE - 168);
            label('Cốc NaOH', 500, TABLE - 104, 492, TABLE - 62);
            if (pink > 0.04) txt('hồng nhạt = điểm cuối', 278, 44, 12.5, '#be185d');
        }
        function sceneTestTubeReaction(opts) {
            caption(opts.caption);
            /* giá ống nghiệm với 3 ống, ống giữa là phản ứng chính */
            shadow(250, 300);
            ctx.save();
            ctx.fillStyle = '#a16207'; ctx.fillRect(108, TABLE - 96, 284, 12);
            ctx.fillRect(108, TABLE - 14, 284, 12);
            ctx.fillRect(112, TABLE - 96, 10, 94); ctx.fillRect(378, TABLE - 96, 10, 94);
            ctx.fillStyle = 'rgba(0,0,0,.18)';
            [168, 250, 332].forEach(function (hx) { ctx.beginPath(); ctx.ellipse(hx, TABLE - 90, 24, 5, 0, 0, 7); ctx.fill(); });
            ctx.restore();
            if (!opts.single) {
                testTube(168, TABLE - 196, 42, 150, 0.5, opts.sideTop || 'rgba(186,230,253,.85)', opts.sideBot || 'rgba(125,211,252,.85)', 0);
                testTube(332, TABLE - 196, 42, 150, 0.5, opts.side2Top || opts.sideTop || 'rgba(254,249,195,.9)', opts.side2Bot || 'rgba(250,204,21,.8)', 0);
            }
            testTube(250, TABLE - 212, 50, 168, opts.frac === undefined ? 0.58 : opts.frac, opts.cTop, opts.cBot, opts.bubbles || 0);
            if (opts.precip) precipitate(250, TABLE - 48, 40, opts.precipAmt === undefined ? R : opts.precipAmt, opts.precip);
            if (opts.solid) solidChunks(250, TABLE - 48, 3, opts.solid, R * 0.6);
            if (opts.dropperColor) dropper(250, TABLE - 292, opts.dropperColor, TABLE - 196);
            if (opts.gasIn) {
                gasTube([[408, 84], [300, 84], [258, TABLE - 196]], 0.22);
                label(opts.gasIn, 452, 66, 400, 84);
            }
            if (opts.heat) {
                var ha = opts.heatAlpha === undefined ? 1 : opts.heatAlpha;
                if (ha > 0.02) { ctx.save(); ctx.globalAlpha = ha; alcoholLamp(486, TABLE, 0.8); ctx.restore(); label('Đèn cồn', 512, TABLE - 66, 496, TABLE - 30); }
            }
            if (opts.steam) steam(250, TABLE - 216, Math.round(3 + R * 8), 34);
            label(opts.mainLabel, 250, 40, 250, TABLE - 196, 'center');
            if (opts.dropperLabel) label(opts.dropperLabel, 318, TABLE - 316, 262, TABLE - 300);
            label('Giá ống nghiệm', 108, TABLE - 122, 150, TABLE - 92);
            if (opts.sideLabel && !opts.single) label(opts.sideLabel, 60, TABLE - 232, 152, TABLE - 180);
            if (opts.side2Label && !opts.single) label(opts.side2Label, 392, TABLE - 232, 348, TABLE - 180);
        }
        function sceneBeakerReaction(opts) {
            caption(opts.caption);
            var bx = 196, bw = 190, bh = 168, by = TABLE - bh;
            if (opts.heat) { tripod(bx + bw / 2, TABLE - 4); alcoholLamp(bx + bw / 2, TABLE, 0.85); by -= 0; }
            beaker(bx, by, bw, bh, opts.frac === undefined ? 0.68 : opts.frac, opts.cTop, opts.cBot, opts.bubbles || 0);
            if (opts.precip) precipitate(bx + bw / 2, TABLE - 6, bw - 44, R, opts.precip);
            if (opts.solid) solidChunks(bx + bw / 2, TABLE - 6, 5, opts.solid, R * 0.55);
            if (opts.stir) {
                var sx = bx + bw / 2 + Math.sin(t * 2.4) * 26;
                line(sx + 34, by - 74, sx, TABLE - 22, 'rgba(100,140,180,.95)', 6);
                label('Đũa thủy tinh khuấy', bx + bw + 18, by - 84, sx + 30, by - 66);
            }
            if (opts.dropperColor) { dropper(bx + bw / 2 - 52, by - 92, opts.dropperColor, by + 26); label(opts.dropperLabel || 'Ống nhỏ giọt', bx - 8, by - 128, bx + bw / 2 - 58, by - 112, 'right'); }
            if (opts.thermo) { thermometer(bx + bw - 30, by - 96, TABLE - 26, 0.3 + R * 0.65); label('Nhiệt kế', bx + bw + 16, by - 96, bx + bw - 24, by - 60); }
            if (opts.steam) steam(bx + bw / 2, by + 8, Math.round(3 + R * 9), 90);
            label(opts.mainLabel, bx + bw / 2, 40, bx + bw / 2, by + 30, 'center');
            if (opts.side) opts.side();
        }
        function sceneElectrolysis() {
            caption('Điện phân CuSO₄: Cu bám cathode, O₂ thoát ở anode');
            var bx = 150, bw = 240, bh = 176, by = TABLE - bh;
            beaker(bx, by, bw, bh, 0.82, mix('#93c5fd', '#dbeafe', R), mix('#1d4ed8', '#93c5fd', R), 0);
            /* điện cực */
            [[bx + 58, 'Cathode (−)', '#b45309'], [bx + bw - 58, 'Anode (+)', '#475569']].forEach(function (e, idx) {
                ctx.fillStyle = e[2]; ctx.fillRect(e[0] - 11, by - 56, 22, bh + 22);
                ctx.strokeStyle = '#1e293b'; ctx.lineWidth = 2; ctx.strokeRect(e[0] - 11, by - 56, 22, bh + 22);
                if (idx === 0) {
                    ctx.fillStyle = 'rgba(234,88,12,' + (0.25 + R * 0.7) + ')';
                    ctx.fillRect(e[0] - 11 - R * 7, by + 16, 22 + R * 14, bh - 22);
                }
                bubbleField(e[0] - 16, by + 26, 32, bh - 40, idx === 0 ? 5 : Math.round(8 + R * 18));
                label(e[1], e[0], by - 92, e[0], by - 52, 'center');
            });
            var bat = batteryPack(510, TABLE - 40, 'DC');
            wire([[bx + 58, by - 56], [bx + 58, 66], [486, 66], [486, TABLE - 70]], '#dc2626', true);
            wire([[bx + bw - 58, by - 56], [bx + bw - 58, 84], [534, 84], [534, TABLE - 70]], '#1e293b', true);
            label('Nguồn điện một chiều', 510, TABLE - 104, 510, TABLE - 72, 'center');
            label('Dung dịch CuSO₄ nhạt dần', 270, 40, 270, by + 44, 'center');
            label('Lớp Cu đỏ bám', 92, TABLE - 62, bx + 44, TABLE - 52, 'right');
        }
        function sceneDaniell() {
            caption('Pin Daniell: Zn bị oxi hóa, Cu²⁺ bị khử, cầu muối khép mạch');
            beaker(96, TABLE - 132, 140, 132, 0.72, 'rgba(224,242,254,.9)', 'rgba(125,211,252,.8)', 0);
            beaker(384, TABLE - 132, 140, 132, 0.72, mix('#93c5fd', '#dbeafe', R), mix('#2563eb', '#93c5fd', R), 0);
            /* lá kim loại */
            ctx.fillStyle = '#94a3b8'; ctx.fillRect(150, TABLE - 196, 20, 150);
            ctx.strokeStyle = '#334155'; ctx.lineWidth = 2; ctx.strokeRect(150, TABLE - 196, 20, 150);
            ctx.fillStyle = 'rgba(234,88,12,.9)'; ctx.fillRect(444 - R * 5, TABLE - 196, 20 + R * 10, 150);
            ctx.strokeRect(444 - R * 5, TABLE - 196, 20 + R * 10, 150);
            /* cầu muối chữ U */
            ctx.save(); ctx.strokeStyle = 'rgba(100,140,180,.95)'; ctx.lineWidth = 17; ctx.lineCap = 'round';
            ctx.beginPath(); ctx.moveTo(206, TABLE - 84); ctx.lineTo(206, 128);
            ctx.quadraticCurveTo(206, 102, 232, 102); ctx.lineTo(388, 102);
            ctx.quadraticCurveTo(414, 102, 414, 128); ctx.lineTo(414, TABLE - 84); ctx.stroke();
            ctx.strokeStyle = 'rgba(254,249,195,.95)'; ctx.lineWidth = 11;
            ctx.beginPath(); ctx.moveTo(206, TABLE - 84); ctx.lineTo(206, 128);
            ctx.quadraticCurveTo(206, 102, 232, 102); ctx.lineTo(388, 102);
            ctx.quadraticCurveTo(414, 102, 414, 128); ctx.lineTo(414, TABLE - 84); ctx.stroke();
            for (var i = 0; i < 8; i++) {
                var prog = (i / 8 + t * 0.06) % 1;
                ctx.fillStyle = i % 2 ? '#dc2626' : '#2563eb';
                ctx.beginPath(); ctx.arc(lerp(214, 406, prog), 102 + Math.sin(prog * Math.PI) * -2, 3.4, 0, 7); ctx.fill();
            }
            ctx.restore();
            meterDial(310, 196, 40, 0.55, 'V', 'vôn kế');
            wire([[160, TABLE - 196], [160, 168], [282, 182]], '#dc2626', true);
            wire([[454, TABLE - 196], [454, 168], [338, 182]], '#1e293b', true);
            label('Lá Zn (anode −)', 160, TABLE - 224, 160, TABLE - 192, 'center');
            label('Lá Cu (cathode +)', 454, TABLE - 224, 454, TABLE - 192, 'center');
            label('Cốc ZnSO₄', 96, TABLE - 152, 130, TABLE - 96, 'right');
            label('Cốc CuSO₄', 524, TABLE - 152, 500, TABLE - 96);
            label('Cầu muối KCl', 310, 62, 310, 100, 'center');
        }
        function sceneSilverMirror() {
            caption('Tráng bạc: lớp Ag gương bám thành ống nghiệm');
            /* nồi nước ấm */
            var px = 250, pw = 210, ph = 118, py = TABLE - ph;
            shadow(px, pw + 20);
            ctx.fillStyle = '#64748b';
            ctx.beginPath();
            ctx.moveTo(px - pw / 2, py); ctx.lineTo(px - pw / 2 + 14, TABLE); ctx.lineTo(px + pw / 2 - 14, TABLE); ctx.lineTo(px + pw / 2, py);
            ctx.closePath(); ctx.fill();
            ctx.fillStyle = 'rgba(125,211,252,.9)';
            ctx.beginPath(); ctx.ellipse(px, py + 4, pw / 2 - 4, 11, 0, 0, 7); ctx.fill();
            bubbleField(px - 70, py + 14, 140, ph - 26, 12);
            steam(px - 60, py - 6, 5, 50); steam(px + 66, py - 6, 5, 50);
            /* ống nghiệm + lớp bạc */
            var tx = px, ty = py - 148, tw = 54, th = 196;
            testTube(tx, ty, tw, th, 0.62, 'rgba(254,249,195,.95)', 'rgba(250,204,21,.75)', 0);
            ctx.save();
            ctx.beginPath();
            ctx.moveTo(tx - tw / 2 + 3, ty + 6); ctx.lineTo(tx - tw / 2 + 3, ty + th - tw / 2);
            ctx.arc(tx, ty + th - tw / 2, tw / 2 - 3, Math.PI, 0, true);
            ctx.lineTo(tx + tw / 2 - 3, ty + 6); ctx.closePath(); ctx.clip();
            var cover = th * 0.62 * (0.15 + R * 0.85);
            var sg = ctx.createLinearGradient(tx - tw / 2, 0, tx + tw / 2, 0);
            sg.addColorStop(0, '#94a3b8'); sg.addColorStop(0.35, '#f8fafc'); sg.addColorStop(0.62, '#cbd5e1'); sg.addColorStop(1, '#f1f5f9');
            ctx.fillStyle = sg;
            ctx.fillRect(tx - tw / 2, ty + th - cover, tw, cover);
            ctx.fillStyle = 'rgba(255,255,255,.9)';
            ctx.fillRect(tx - 12, ty + th - cover, 7, cover);
            for (var i = 0; i < 10; i++) {
                var sx = tx + (rnd(i * 7) - 0.5) * 38, sy = ty + th - rnd(i * 3) * cover;
                var tw2 = 0.5 + 0.5 * Math.sin(t * 5 + i * 2);
                ctx.strokeStyle = 'rgba(255,255,255,' + tw2 + ')'; ctx.lineWidth = 1.6;
                line(sx - 5, sy, sx + 5, sy, 'rgba(255,255,255,' + tw2 + ')', 1.6);
                line(sx, sy - 5, sx, sy + 5, 'rgba(255,255,255,' + tw2 + ')', 1.6);
            }
            ctx.restore();
            /* chai thuốc thử bên cạnh */
            beaker(452, TABLE - 104, 86, 104, 0.55, 'rgba(254,249,195,.9)', 'rgba(250,204,21,.7)', 0);
            label('Ống nghiệm: glucose + Tollens', tx, 40, tx, ty + 26, 'center');
            label('Lớp Ag (gương bạc)', tx + 44, ty + 96, tx + 22, ty + th - cover / 2);
            label('Nồi nước ấm ~60 °C', px - pw / 2 - 8, py + 34, px - pw / 2 + 16, py + 44, 'right');
            label('Thuốc thử Tollens', 452, TABLE - 132, 452, TABLE - 84, 'center');
        }
        function sceneCopperNail() {
            caption('Fe + CuSO₄: đồng đỏ bám trên đinh sắt, dung dịch nhạt màu');
            var bx = 196, bw = 216, bh = 176, by = TABLE - bh;
            beaker(bx, by, bw, bh, 0.8, mix('#93c5fd', '#dbeafe', R), mix('#1d4ed8', '#7dd3fc', R), 0);
            /* đinh sắt chéo */
            ctx.save(); ctx.translate(304, by + 58); ctx.rotate(0.5);
            ctx.fillStyle = '#64748b'; ctx.fillRect(-7, -96, 14, 196);
            ctx.fillStyle = '#475569'; ctx.fillRect(-17, -108, 34, 14);
            ctx.beginPath(); ctx.moveTo(-7, 100); ctx.lineTo(0, 124); ctx.lineTo(7, 100); ctx.closePath(); ctx.fill();
            var coat = 196 * (0.12 + R * 0.88);
            ctx.fillStyle = 'rgba(234,88,12,.92)';
            ctx.fillRect(-7 - R * 4, 100 - coat, 14 + R * 8, coat);
            for (var i = 0; i < 26; i++) {
                ctx.fillStyle = i % 2 ? '#c2410c' : '#fb923c';
                ctx.beginPath();
                ctx.arc((rnd(i * 7) - 0.5) * (16 + R * 8), 100 - rnd(i * 3) * coat, 2.6, 0, 7); ctx.fill();
            }
            ctx.restore();
            precipitate(304, TABLE - 6, 120, R * 0.6, 'rgba(194,65,12,.85)');
            label('Đinh sắt (Fe)', 196, 58, 258, by + 6, 'center');
            label('Lớp Cu đỏ cam bám', 420, 120, 348, by + 96);
            label('Dung dịch CuSO₄ nhạt dần', 304, TABLE - 206, 250, by + 40, 'center');
        }
        function sceneBurningGas(opts) {
            caption(opts.caption);
            /* bình khí + ống dẫn + ngọn lửa + cốc úp */
            var bx = 92;
            ctx.save(); shadow(bx + 40, 110);
            ctx.fillStyle = '#0ea5e9';
            ctx.beginPath();
            if (ctx.roundRect) ctx.roundRect(bx, TABLE - 168, 82, 168, 16); else ctx.rect(bx, TABLE - 168, 82, 168);
            ctx.fill(); ctx.strokeStyle = '#0369a1'; ctx.lineWidth = 2.6; ctx.stroke();
            ctx.fillStyle = '#facc15'; ctx.fillRect(bx, TABLE - 168, 82, 30);
            txt(opts.gas, bx + 41, TABLE - 86, 17, '#fff');
            ctx.fillStyle = '#334155'; ctx.fillRect(bx + 30, TABLE - 190, 22, 24);
            ctx.beginPath(); ctx.arc(bx + 41, TABLE - 196, 13, 0, 7);
            ctx.strokeStyle = '#334155'; ctx.lineWidth = 4; ctx.stroke();
            ctx.restore();
            gasTube([[bx + 52, TABLE - 182], [250, TABLE - 182], [286, TABLE - 150]], 0.24);
            /* đầu đốt + lửa */
            line(286, TABLE - 150, 306, TABLE - 118, '#475569', 9);
            var fx = 312, fy = TABLE - 116;
            [[46, 'rgba(59,130,246,.55)'], [34, 'rgba(96,165,250,.8)'], [20, 'rgba(191,219,254,.95)']].forEach(function (L, li) {
                var wob = Math.sin(t * 9 + li * 2) * 4;
                ctx.beginPath();
                ctx.moveTo(fx - 13, fy);
                ctx.bezierCurveTo(fx - 16, fy - L[0] * 0.5, fx - 4 + wob, fy - L[0] * 0.8, fx + wob, fy - L[0] * (0.8 + R * 0.45));
                ctx.bezierCurveTo(fx + 8 + wob, fy - L[0] * 0.7, fx + 15, fy - L[0] * 0.4, fx + 13, fy);
                ctx.closePath(); ctx.fillStyle = L[1]; ctx.fill();
            });
            /* cốc úp đọng hơi nước */
            ctx.save();
            ctx.beginPath();
            ctx.moveTo(fx - 52, fy - 96); ctx.lineTo(fx + 52, fy - 96); ctx.lineTo(fx + 44, fy - 8); ctx.lineTo(fx - 44, fy - 8);
            ctx.closePath(); ctx.clip();
            ctx.fillStyle = 'rgba(224,242,254,.28)'; ctx.fillRect(fx - 52, fy - 96, 104, 88);
            for (var i = 0; i < 26; i++) {
                ctx.fillStyle = 'rgba(125,211,252,' + (0.35 + R * 0.55) + ')';
                ctx.beginPath();
                ctx.arc(fx - 44 + rnd(i * 7) * 88, fy - 92 + rnd(i * 13) * 76, 1.8 + rnd(i) * 2.4, 0, 7); ctx.fill();
            }
            ctx.restore();
            ctx.beginPath();
            ctx.moveTo(fx - 52, fy - 96); ctx.lineTo(fx + 52, fy - 96); ctx.lineTo(fx + 44, fy - 8); ctx.lineTo(fx - 44, fy - 8);
            glassStroke();
            if (opts.limewater) {
                testTube(512, TABLE - 150, 46, 150, 0.62, mix('#e0f2fe', '#f8fafc', R), mix('#7dd3fc', '#e2e8f0', R), Math.round(4 + R * 10));
                gasTube([[fx + 40, fy - 60], [470, fy - 60], [512, TABLE - 150]], 0.2);
                label('Nước vôi trong đục', 512, TABLE - 182, 512, TABLE - 120, 'center');
            }
            label('Bình chứa ' + opts.gas, bx + 41, TABLE - 226, bx + 41, TABLE - 192, 'center');
            label('Ngọn lửa xanh', fx + 58, fy - 34, fx + 12, fy - 30);
            label('Cốc úp: đọng hơi nước', fx, fy - 128, fx, fy - 94, 'center');
        }
        function scenePrepareSolution() {
            caption('Pha dung dịch: cân NaCl, hòa tan, định mức tới vạch');
            balance(128, TABLE, (R * 14.6).toFixed(2).replace('.', ',') + ' g');
            solidChunks(104, TABLE - 44, 3, '#f8fafc', 0);
            beaker(238, TABLE - 112, 104, 112, 0.55, 'rgba(186,230,253,.9)', 'rgba(56,189,248,.8)', 4);
            line(330, TABLE - 190, 302, TABLE - 34, 'rgba(100,140,180,.95)', 6);
            volumetric(452, TABLE, 216, 0.3 + R * 0.62, 'rgba(125,211,252,.85)');
            funnel(452, TABLE - 262, 84);
            var drip = (t * 0.9) % 1;
            ctx.fillStyle = 'rgba(56,189,248,.95)';
            ctx.beginPath(); ctx.ellipse(452, TABLE - 222 + drip * 44, 3.4, 5, 0, 0, 7); ctx.fill();
            label('Cân điện tử', 128, TABLE - 84, 128, TABLE - 40, 'center');
            label('Cốc hòa tan NaCl', 290, TABLE - 146, 290, TABLE - 80, 'center');
            label('Đũa thủy tinh', 356, TABLE - 206, 326, TABLE - 180);
            label('Phễu', 500, TABLE - 268, 478, TABLE - 248);
            label('Bình định mức 250 mL', 452, 44, 452, TABLE - 170, 'center');
            label('Vạch định mức', 524, TABLE - 196, 468, TABLE - 190);
        }
        function sceneIndicator() {
            var aAcid = vAmt('acid'), aBase = vAmt('base');
            caption(aBase > 0.5 ? 'Dung dịch base: quỳ tím hóa xanh, phenolphtalein hồng'
                    : aAcid > 0.5 ? 'Dung dịch acid: quỳ tím hóa đỏ'
                    : 'Trung tính: quỳ tím không đổi màu');
            var cTop = mix(mix('#e9d5ff', '#fca5a5', aAcid), '#93c5fd', aBase);
            var cBot = mix(mix('#a855f7', '#dc2626', aAcid), '#2563eb', aBase);
            testTube(292, TABLE - 224, 56, 184, 0.6, cTop, cBot, 0);
            /* giấy quỳ nhúng đổi màu theo nút */
            ctx.save(); ctx.translate(310, TABLE - 262); ctx.rotate(0.24);
            ctx.fillStyle = cBot; ctx.fillRect(-7, 0, 14, 92);
            ctx.fillStyle = '#f8fafc'; ctx.fillRect(-7, 0, 14, 26);
            ctx.restore();
            dropper(196, 84, aBase > 0.5 ? 'rgba(37,99,235,.9)' : 'rgba(220,38,38,.9)', TABLE - 224);
            txt(aBase > 0.5 ? 'quỳ xanh' : aAcid > 0.5 ? 'quỳ đỏ' : 'quỳ tím', 292, TABLE + 24, 13.5, cBot);
            label('Giấy quỳ tím', 430, TABLE - 262, 330, TABLE - 238, 'center');
            label('Ống nghiệm dung dịch thử', 150, TABLE - 160, 262, TABLE - 140, 'right');
            label(aBase > 0.5 ? 'Nhỏ NaOH loãng' : 'Nhỏ HCl loãng', 196, 56, 204, 76, 'center');
        }
        function scenePHMeter() {
            caption('Đo pH: điện cực nhúng vào dung dịch, máy hiện số');
            beaker(196, TABLE - 150, 180, 150, 0.72, mix('#fca5a5', '#93c5fd', R), mix('#dc2626', '#2563eb', R), 3);
            line(250, 96, 268, TABLE - 40, '#334155', 9);
            ctx.fillStyle = '#0ea5e9'; ctx.beginPath(); ctx.arc(270, TABLE - 34, 10, 0, 7); ctx.fill();
            /* máy đo */
            shadow(486, 140);
            ctx.fillStyle = '#1e293b';
            ctx.beginPath();
            if (ctx.roundRect) ctx.roundRect(420, TABLE - 196, 136, 104, 12); else ctx.rect(420, TABLE - 196, 136, 104);
            ctx.fill();
            ctx.fillStyle = '#dcfce7'; ctx.fillRect(434, TABLE - 182, 108, 44);
            txt('pH ' + (R * 7).toFixed(2).replace('.', ','), 488, TABLE - 159, 21, '#166534');
            ctx.fillStyle = '#475569';
            [0, 1, 2].forEach(function (i) { ctx.beginPath(); ctx.arc(452 + i * 36, TABLE - 116, 10, 0, 7); ctx.fill(); });
            wire([[258, 92], [340, 70], [452, TABLE - 196]], '#334155', false);
            /* thang pH */
            for (var i = 0; i <= 14; i++) {
                ctx.fillStyle = 'hsl(' + (i * 19) + ',85%,55%)';
                ctx.fillRect(120 + i * 27, 44, 25, 16);
                if (i % 2 === 0) txt(String(i), 132 + i * 27, 74, 10.5, '#334155');
            }
            arrow(120 + R * 7 * 27, 34, 120 + R * 7 * 27, 42, '#dc2626', 3);
            label('Điện cực pH', 168, 104, 248, 130, 'right');
            label('Dung dịch HCl', 286, TABLE - 186, 300, TABLE - 96, 'center');
            label('Máy đo pH', 488, TABLE - 228, 488, TABLE - 198, 'center');
        }
        function sceneNO2Equilibrium() {
            var hot = vAmt('nong');
            caption(hot > 0.5 ? 'Đun nóng: cân bằng dịch trái, màu nâu đậm (nhiều NO₂)'
                              : 'Làm lạnh: cân bằng dịch phải, màu nhạt (nhiều N₂O₄)');
            var tubeX = 310;
            /* cốc ngâm đổi dần nước đá <-> nước nóng theo nút */
            if (hot < 0.98) {
                ctx.save(); ctx.globalAlpha = 1 - hot;
                beaker(196, TABLE - 118, 228, 118, 0.78, 'rgba(186,230,253,.95)', 'rgba(125,211,252,.9)', 0);
                solidChunks(310, TABLE - 66, 6, 'rgba(224,242,254,.95)', 0);
                ctx.restore();
            }
            if (hot > 0.02) {
                ctx.save(); ctx.globalAlpha = hot;
                beaker(196, TABLE - 118, 228, 118, 0.78, 'rgba(254,215,170,.9)', 'rgba(249,115,22,.75)', Math.round(4 + R * 14));
                alcoholLamp(310, TABLE + 30, 0.4 + R * 0.6);
                ctx.restore();
                steam(310, TABLE - 122, Math.round(hot * (3 + R * 8)), 90);
            }
            txt(hot > 0.5 ? 'cốc nước nóng' : 'cốc nước đá', 310, TABLE + 24, 13, hot > 0.5 ? '#c2410c' : '#0284c7');
            ctx.save();
            ctx.beginPath();
            ctx.moveTo(tubeX - 30, 96); ctx.lineTo(tubeX - 30, TABLE - 58);
            ctx.arc(tubeX, TABLE - 58, 30, Math.PI, 0, true);
            ctx.lineTo(tubeX + 30, 96); ctx.closePath(); ctx.clip();
            ctx.fillStyle = mix('#fef3c7', '#92400e', 0.12 + hot * 0.88); ctx.fillRect(tubeX - 30, 96, 60, TABLE - 140);
            for (var i = 0; i < 20; i++) {
                ctx.fillStyle = 'rgba(120,53,15,' + (0.15 + hot * 0.7) + ')';
                ctx.beginPath();
                ctx.arc(tubeX + (rnd(i * 7) - 0.5) * 44, 116 + ((rnd(i * 3) + t * (0.02 + hot * 0.08)) % 1) * (TABLE - 196), 4.4, 0, 7); ctx.fill();
            }
            ctx.restore();
            ctx.beginPath();
            ctx.moveTo(tubeX - 30, 96); ctx.lineTo(tubeX - 30, TABLE - 58);
            ctx.arc(tubeX, TABLE - 58, 30, Math.PI, 0, true);
            ctx.lineTo(tubeX + 30, 96); glassStroke();
            ctx.fillStyle = '#b45309'; ctx.fillRect(tubeX - 34, 82, 68, 16);
            label('Ống kín chứa NO₂ ⇌ N₂O₄', tubeX, 52, tubeX, 88, 'center');
            label(hot > 0.5 ? 'Cốc nước nóng: đậm màu' : 'Cốc nước đá: nhạt màu', 150, TABLE - 152, 250, TABLE - 104, 'center');
        }
        function sceneChromate() {
            caption('Chromate ⇌ dichromate: acid hóa cam, base hóa vàng');
            var col = mix('#facc15', '#ea580c', VAR ? vAmt('acid') : R);
            sceneBeakerReaction({
                caption: 'Chromate ⇌ dichromate: thêm acid → da cam, thêm base → vàng',
                cTop: col, cBot: mix('#eab308', '#c2410c', VAR ? vAmt('acid') : R), frac: 0.68,
                dropperColor: (VAR ? vAmt('acid') : R) > 0.5 ? 'rgba(220,38,38,.9)' : 'rgba(37,99,235,.9)',
                dropperLabel: (VAR ? vAmt('acid') : R) > 0.5 ? 'Nhỏ HCl' : 'Nhỏ NaOH',
                mainLabel: (VAR ? vAmt('acid') : R) > 0.5 ? 'Cr₂O₇²⁻ da cam' : 'CrO₄²⁻ vàng',
                stir: true
            });
        }
        function sceneCorrosion() {
            var corr = VAR ? (0.12 + vAmt('nacl') * 0.88) : 1;
            var RR = R * corr;
            caption(VAR && vAmt('nacl') < 0.5 ? 'Nước cất: ăn mòn rất chậm, gần như không đổi màu'
                                              : 'Ăn mòn điện hóa: Fe²⁺ xanh đậm, OH⁻ làm hồng phenolphtalein');
            shadow(310, 380);
            ctx.save();
            ctx.beginPath(); ctx.ellipse(310, TABLE - 66, 196, 92, 0, 0, 7); ctx.clip();
            ctx.fillStyle = 'rgba(254,249,195,.85)'; ctx.fillRect(104, TABLE - 168, 412, 204);
            var blue = ctx.createRadialGradient(310, TABLE - 66, 8, 310, TABLE - 66, 120 + RR * 60);
            blue.addColorStop(0, 'rgba(29,78,216,' + (0.35 + RR * 0.55) + ')');
            blue.addColorStop(1, 'rgba(29,78,216,0)');
            ctx.fillStyle = blue; ctx.fillRect(104, TABLE - 168, 412, 204);
            [[150, TABLE - 66], [470, TABLE - 66]].forEach(function (p) {
                var pink = ctx.createRadialGradient(p[0], p[1], 4, p[0], p[1], 52 + RR * 40);
                pink.addColorStop(0, 'rgba(236,72,153,' + (0.3 + RR * 0.6) + ')');
                pink.addColorStop(1, 'rgba(236,72,153,0)');
                ctx.fillStyle = pink; ctx.fillRect(p[0] - 100, p[1] - 100, 200, 200);
            });
            ctx.restore();
            ctx.beginPath(); ctx.ellipse(310, TABLE - 66, 196, 92, 0, 0, 7); glassStroke();
            /* đinh sắt nằm ngang */
            ctx.save(); ctx.translate(310, TABLE - 66);
            ctx.fillStyle = '#64748b'; ctx.fillRect(-150, -7, 300, 14);
            ctx.fillStyle = '#475569'; ctx.fillRect(-166, -15, 18, 30);
            ctx.beginPath(); ctx.moveTo(150, -7); ctx.lineTo(176, 0); ctx.lineTo(150, 7); ctx.closePath(); ctx.fill();
            ctx.fillStyle = 'rgba(194,65,12,' + (0.2 + RR * 0.7) + ')';
            for (var i = 0; i < 22; i++) {
                ctx.beginPath(); ctx.arc((rnd(i * 7) - 0.5) * 280, (rnd(i * 3) - 0.5) * 12, 2.8, 0, 7); ctx.fill();
            }
            ctx.restore();
            label('Đĩa petri: agar + NaCl + chỉ thị', 310, 52, 310, TABLE - 148, 'center');
            label('Thân đinh: Fe → Fe²⁺ (xanh đậm)', 310, TABLE - 196, 310, TABLE - 80, 'center');
            label('Đầu đinh: OH⁻ (hồng)', 128, TABLE - 176, 158, TABLE - 76, 'center');
            label('Mũi đinh: OH⁻ (hồng)', 492, TABLE - 176, 462, TABLE - 76, 'center');
        }
        function sceneSodiumWater() {
            caption('Na + nước: giọt Na chạy trên mặt nước, phenolphtalein hóa hồng');
            var bx = 130, bw = 360, bh = 120, by = TABLE - bh;
            beaker(bx, by, bw, bh, 0.74, mix('#bae6fd', '#f9a8d4', R * 0.85), mix('#38bdf8', '#ec4899', R * 0.85), Math.round(6 + R * 20));
            var nx = 310 + Math.sin(t * 1.7) * 105, ny = by + bh * 0.26 - 8;
            ctx.save();
            var g = ctx.createRadialGradient(nx - 5, ny - 6, 2, nx, ny, 19);
            g.addColorStop(0, '#f8fafc'); g.addColorStop(0.6, '#cbd5e1'); g.addColorStop(1, '#64748b');
            ctx.fillStyle = g; ctx.beginPath(); ctx.arc(nx, ny, 16 - R * 5, 0, 7); ctx.fill();
            ctx.strokeStyle = '#475569'; ctx.lineWidth = 2; ctx.stroke();
            for (var i = 0; i < 8; i++) {
                var prog = (rnd(i * 7) + t * 0.8) % 1;
                ctx.fillStyle = 'rgba(251,191,36,' + (1 - prog) + ')';
                ctx.beginPath();
                ctx.arc(nx + (rnd(i * 3) - 0.5) * 44, ny - 12 - prog * 34, 2.4, 0, 7); ctx.fill();
            }
            ctx.restore();
            steam(nx, ny - 18, 6, 30);
            /* kẹp gắp */
            line(516, 84, 452, by + 30, '#475569', 6);
            line(532, 96, 458, by + 44, '#64748b', 6);
            label('Mẩu Na nóng chảy', nx, 66, nx, ny - 18, 'center');
            label('Chậu nước + phenolphtalein', 310, TABLE - 176, 250, by + 52, 'center');
            label('Kẹp gắp', 540, 72, 508, 92);
        }
        function sceneSugarAcid() {
            caption('H₂SO₄ đặc than hóa đường: khối than đen phồng lên');
            var bx = 216, bw = 188, bh = 150, by = TABLE - bh;
            beaker(bx, by, bw, bh, 0.3, 'rgba(254,249,195,.9)', 'rgba(250,204,21,.8)', 0);
            /* cột than phồng */
            var ch = 26 + R * 138;
            ctx.save();
            ctx.beginPath();
            ctx.moveTo(bx + 34, TABLE - 40);
            ctx.bezierCurveTo(bx + 26, TABLE - 40 - ch * 0.6, bx + 62, TABLE - 44 - ch, bx + bw / 2, TABLE - 48 - ch);
            ctx.bezierCurveTo(bx + bw - 62, TABLE - 44 - ch, bx + bw - 26, TABLE - 40 - ch * 0.6, bx + bw - 34, TABLE - 40);
            ctx.closePath();
            var cg = ctx.createLinearGradient(bx, TABLE - ch, bx + bw, TABLE);
            cg.addColorStop(0, '#44403c'); cg.addColorStop(0.5, '#1c1917'); cg.addColorStop(1, '#292524');
            ctx.fillStyle = cg; ctx.fill();
            ctx.clip();
            for (var i = 0; i < 42; i++) {
                ctx.fillStyle = i % 3 ? 'rgba(87,83,78,.8)' : 'rgba(0,0,0,.9)';
                ctx.beginPath();
                ctx.arc(bx + 40 + rnd(i * 7) * (bw - 80), TABLE - 46 - rnd(i * 13) * ch, 3 + rnd(i) * 6, 0, 7); ctx.fill();
            }
            ctx.restore();
            steam(310, TABLE - 56 - ch, Math.round(4 + R * 9), 80);
            /* chai acid rót */
            ctx.save(); ctx.translate(452, 128); ctx.rotate(-0.72);
            ctx.fillStyle = 'rgba(254,249,195,.85)';
            ctx.beginPath();
            if (ctx.roundRect) ctx.roundRect(-30, -58, 60, 104, 10); else ctx.rect(-30, -58, 60, 104);
            ctx.fill(); glassStroke();
            ctx.fillStyle = '#dc2626'; ctx.fillRect(-30, -58, 60, 22);
            txt('H₂SO₄', 0, 2, 14, '#991b1b'); txt('đặc', 0, 22, 11, '#991b1b');
            ctx.restore();
            ctx.strokeStyle = 'rgba(250,204,21,.9)'; ctx.lineWidth = 4;
            ctx.beginPath(); ctx.moveTo(414, 158); ctx.quadraticCurveTo(372, 196, 336, TABLE - 60 - ch * 0.7); ctx.stroke();
            label('Khối than xốp phồng lên', 150, 96, 262, TABLE - 70 - ch * 0.7, 'center');
            label('Cốc chứa đường', 310, TABLE - 196, 250, by + 60, 'center');
            label('Chai H₂SO₄ đặc', 516, 74, 478, 104);
        }
        function sceneSoap() {
            caption('Xà phòng hóa: đun dầu với NaOH, thêm NaCl tách xà phòng');
            tripod(252, TABLE - 58);
            alcoholLamp(252, TABLE, 0.75);
            beaker(162, TABLE - 216, 180, 158, 0.66, 'rgba(254,249,195,.92)', 'rgba(245,158,11,.85)', Math.round(6 + R * 16));
            var sx = 252 + Math.sin(t * 2.2) * 30;
            line(sx + 40, TABLE - 292, sx, TABLE - 92, 'rgba(100,140,180,.95)', 6);
            steam(252, TABLE - 212, 7, 90);
            /* lớp xà phòng nổi */
            ctx.save();
            ctx.fillStyle = 'rgba(255,255,255,' + (0.35 + R * 0.6) + ')';
            ctx.beginPath(); ctx.ellipse(252, TABLE - 216 + 158 * 0.34, 82, 13 + R * 9, 0, 0, 7); ctx.fill();
            for (var i = 0; i < 12; i++) {
                ctx.strokeStyle = 'rgba(255,255,255,.9)'; ctx.lineWidth = 1.6;
                ctx.beginPath(); ctx.arc(196 + rnd(i * 7) * 112, TABLE - 164 + (rnd(i * 3) - 0.5) * 16, 4 + rnd(i) * 6, 0, 7); ctx.stroke();
            }
            ctx.restore();
            /* bánh xà phòng thành phẩm */
            ctx.save(); shadow(486, 110);
            var g = ctx.createLinearGradient(436, TABLE - 66, 536, TABLE);
            g.addColorStop(0, '#fbcfe8'); g.addColorStop(1, '#ec4899');
            ctx.fillStyle = g; ctx.strokeStyle = '#be185d'; ctx.lineWidth = 2.4;
            ctx.beginPath();
            if (ctx.roundRect) ctx.roundRect(436, TABLE - 62, 100, 52, 16); else ctx.rect(436, TABLE - 62, 100, 52);
            ctx.fill(); ctx.stroke();
            txt('XÀ PHÒNG', 486, TABLE - 36, 13, '#fff');
            ctx.restore();
            label('Cốc dầu ăn + NaOH đun nóng', 252, 52, 252, TABLE - 196, 'center');
            label('Đũa khuấy', 372, TABLE - 300, sx + 36, TABLE - 282);
            label('Lớp xà phòng tách ra', 92, TABLE - 196, 196, TABLE - 166, 'right');
            label('Đèn cồn', 130, TABLE - 30, 222, TABLE - 24, 'right');
            label('Bánh xà phòng', 486, TABLE - 92, 486, TABLE - 64, 'center');
        }
        /* ---------- cảnh Vật lí ---------- */
        function sceneFreeFall() {
            caption('Rơi tự do: cổng quang điện đo thời gian rơi');
            stand(120, 56);
            clampArm(120, 92, 238);
            ruler(150, 92, 216, true);
            photogate(258, TABLE - 66);
            photogate(258, 190);
            var prog = (t * 0.55) % 1.25;
            var by = 104 + Math.min(1, prog) * Math.min(1, prog) * (TABLE - 128);
            ctx.save();
            ctx.strokeStyle = 'rgba(100,116,139,.35)'; ctx.lineWidth = 3;
            for (var i = 1; i <= 3; i++) {
                ctx.beginPath(); ctx.arc(258, by - i * 20 * Math.min(1, prog), 15, 0, 7); ctx.stroke();
            }
            var g = ctx.createRadialGradient(252, by - 6, 3, 258, by, 17);
            g.addColorStop(0, '#f8fafc'); g.addColorStop(0.55, '#94a3b8'); g.addColorStop(1, '#475569');
            ctx.fillStyle = g; ctx.beginPath(); ctx.arc(258, by, 16, 0, 7); ctx.fill();
            ctx.strokeStyle = '#334155'; ctx.lineWidth = 2; ctx.stroke();
            ctx.restore();
            ctx.fillStyle = '#fbbf24'; ctx.fillRect(206, TABLE - 16, 104, 16);
            txt('đệm xốp', 258, TABLE + 18, 11, '#92400e');
            stopwatch(448, 150, 'đồng hồ đo t');
            wire([[282, 150], [380, 140], [424, 140]], '#334155', false);
            arrow(356, 104, 356, TABLE - 30, '#2563eb', 3);
            txt('h', 372, 210, 15, '#2563eb');
            arrow(258, by + 24, 258, by + 52, '#dc2626', 3);
            txt('g', 276, by + 40, 14, '#dc2626');
            label('Giá đỡ + kẹp thả vật', 120, 40, 190, 92, 'center');
            label('Thước đo độ cao', 92, 196, 146, 210, 'right');
            label('Cổng quang điện', 392, TABLE - 110, 284, TABLE - 104);
            label('Vật rơi', 330, 84, 272, 108);
        }
        function sceneTrackCart(opts) {
            caption(opts.caption);
            track(56, 564, TABLE - 22);
            ruler(70, TABLE + 18, 470, false);
            if (opts.two) {
                var ph = (t * 0.42) % 1;
                var x1 = ph < 0.45 ? lerp(150, 282, ph / 0.45) : lerp(282, 420, (ph - 0.45) / 0.55);
                var x2 = ph < 0.45 ? 374 : lerp(374, 512, (ph - 0.45) / 0.55);
                cart(x1, TABLE - 22, '#fca5a5', 'm₁');
                cart(x2, TABLE - 22, '#93c5fd', 'm₂');
                arrow(x1 - 66, TABLE - 84, x1 - 16, TABLE - 84, '#dc2626', 3.4);
                txt('v₁', x1 - 42, TABLE - 100, 14, '#dc2626');
                if (ph >= 0.45) { arrow(x2 + 16, TABLE - 84, x2 + 58, TABLE - 84, '#2563eb', 3.4); txt('v', x2 + 38, TABLE - 100, 14, '#2563eb'); }
                label('Xe 1 chuyển động', 150, 92, 150, TABLE - 62, 'center');
                label('Xe 2 đứng yên rồi dính vào', 452, 92, 452, TABLE - 62, 'center');
            } else {
                var cx2 = 120 + ((t * 62) % 400);
                cart(cx2, TABLE - 22, '#fca5a5', opts.cartText || 'xe');
                arrow(cx2 - 84, TABLE - 84, cx2 - 54, TABLE - 84, '#dc2626', 3.4);
                txt('v', cx2 - 70, TABLE - 102, 14, '#dc2626');
                [210, 410].forEach(function (gx) { photogate(gx, TABLE - 22); });
                stopwatch(516, 108, 'đo thời gian');
                label('Máng khí / đường ray', 160, TABLE - 150, 160, TABLE - 4, 'center');
                label('Cổng quang điện', 410, TABLE - 150, 410, TABLE - 84, 'center');
                label('Thước đo quãng đường', 310, TABLE - 196, 310, TABLE + 14, 'center');
            }
        }
        function sceneProjectile() {
            caption('Ném ngang: quỹ đạo parabol, tầm xa L = v₀√(2h/g)');
            /* máng cong trên bàn */
            ctx.save();
            ctx.fillStyle = '#94a3b8'; ctx.fillRect(66, TABLE - 196, 16, 196);
            ctx.strokeStyle = '#2563eb'; ctx.lineWidth = 9; ctx.lineCap = 'round';
            ctx.beginPath(); ctx.moveTo(82, TABLE - 196);
            ctx.quadraticCurveTo(92, TABLE - 118, 196, TABLE - 112); ctx.stroke();
            ctx.strokeStyle = '#93c5fd'; ctx.lineWidth = 3.4;
            ctx.beginPath(); ctx.moveTo(82, TABLE - 200);
            ctx.quadraticCurveTo(92, TABLE - 122, 196, TABLE - 116); ctx.stroke();
            ctx.restore();
            ruler(120, TABLE - 196, 100, true);
            var L = 150 + R * 230;
            ctx.save(); ctx.strokeStyle = 'rgba(37,99,235,.55)'; ctx.lineWidth = 2.6; ctx.setLineDash([7, 6]);
            ctx.beginPath();
            for (var i = 0; i <= 40; i++) {
                var k = i / 40;
                var px = 200 + L * k, py = TABLE - 112 + (112 - 14) * k * k;
                i ? ctx.lineTo(px, py) : ctx.moveTo(px, py);
            }
            ctx.stroke(); ctx.restore();
            var prog = (t * 0.6) % 1.2;
            var kk = Math.min(1, prog);
            var bx = prog < 0.18 ? lerp(96, 200, prog / 0.18) : 200 + L * kk;
            var by = prog < 0.18 ? lerp(TABLE - 206, TABLE - 124, Math.pow(prog / 0.18, 1.6)) : TABLE - 124 + 98 * kk * kk;
            var g = ctx.createRadialGradient(bx - 4, by - 5, 2, bx, by, 14);
            g.addColorStop(0, '#fecaca'); g.addColorStop(1, '#dc2626');
            ctx.fillStyle = g; ctx.beginPath(); ctx.arc(bx, by, 13, 0, 7); ctx.fill();
            ctx.strokeStyle = '#7f1d1d'; ctx.lineWidth = 2; ctx.stroke();
            /* giấy than hứng điểm rơi */
            ctx.fillStyle = '#f8fafc'; ctx.strokeStyle = '#64748b'; ctx.lineWidth = 2;
            ctx.fillRect(200 + L - 52, TABLE - 8, 104, 8); ctx.strokeRect(200 + L - 52, TABLE - 8, 104, 8);
            ctx.fillStyle = '#1e293b'; ctx.beginPath(); ctx.arc(200 + L, TABLE - 5, 4.4, 0, 7); ctx.fill();
            arrow(200, TABLE + 24, 200 + L, TABLE + 24, '#16a34a', 3);
            txt('tầm xa L', 200 + L / 2, TABLE + 34, 12, '#166534');
            arrow(200, TABLE - 112, 248, TABLE - 112, '#dc2626', 3.4);
            txt('v₀', 228, TABLE - 130, 14, '#dc2626');
            label('Máng cong', 96, TABLE - 248, 100, TABLE - 196, 'center');
            label('Viên bi', bx, by - 44, bx, by - 14, 'center');
            label('Giấy than đánh dấu điểm rơi', 200 + L, TABLE - 52, 200 + L, TABLE - 10, 'center');
            label('Độ cao h', 66, TABLE - 120, 116, TABLE - 140, 'right');
        }
        function sceneFriction() {
            caption('Ma sát trượt: kéo đều, lực kế chỉ F = μmg');
            ctx.fillStyle = '#d6c7b2'; ctx.fillRect(56, TABLE - 8, 508, 10);
            ctx.strokeStyle = 'rgba(120,90,50,.6)'; ctx.lineWidth = 1.4;
            for (var px = 66; px < 556; px += 22) line(px, TABLE + 2, px - 8, TABLE + 12, 'rgba(120,90,50,.6)', 1.4);
            var bx = 210 + Math.sin(t * 0.8) * 26;
            massBlock(bx, TABLE - 74, 104, 66, 'khối gỗ m', '#d6a35c');
            massBlock(bx, TABLE - 116, 62, 42, 'quả cân', '#93c5fd');
            /* lực kế lò xo ngang */
            var fx = bx + 118, fy = TABLE - 48;
            line(bx + 52, fy, fx - 44, fy, '#334155', 3);
            ctx.save();
            ctx.fillStyle = '#f8fafc'; ctx.strokeStyle = '#334155'; ctx.lineWidth = 2.4;
            ctx.beginPath();
            if (ctx.roundRect) ctx.roundRect(fx - 44, fy - 17, 96, 34, 9); else ctx.rect(fx - 44, fy - 17, 96, 34);
            ctx.fill(); ctx.stroke();
            springCoil(fx - 34, fy, 1, 0);
            ctx.strokeStyle = '#64748b'; ctx.lineWidth = 2.4; ctx.beginPath();
            for (var i = 0; i < 8; i++) ctx.lineTo(fx - 34 + i * 8, fy + (i % 2 ? 8 : -8));
            ctx.stroke();
            txt((0.5 + R * 4.5).toFixed(1).replace('.', ',') + ' N', fx + 24, fy, 12.5, '#dc2626');
            ctx.restore();
            /* tay kéo + mũi tên lực */
            arrow(fx + 58, fy, fx + 118, fy, '#dc2626', 4);
            txt('F kéo', fx + 88, fy - 22, 13, '#dc2626');
            arrow(bx - 52, TABLE - 22, bx - 112, TABLE - 22, '#b45309', 4);
            txt('F ma sát', bx - 84, TABLE - 44, 12.5, '#b45309');
            arrow(bx, TABLE - 8, bx, TABLE + 26, '#2563eb', 3);
            label('Mặt phẳng ngang', 110, TABLE - 130, 110, TABLE - 12, 'center');
            label('Lực kế', fx + 4, fy - 52, fx + 4, fy - 18, 'center');
        }
        function sceneSpringStand(opts) {
            caption(opts.caption);
            stand(150, 52);
            clampArm(150, 84, 292);
            ruler(330, 84, 190, true);
            var stretch = opts.oscillate ? 118 + Math.sin(t * (2.2 + R * 2.6)) * 34 : 92 + R * 96;
            springCoil(292, 84, stretch, 17);
            var my = 84 + stretch;
            line(292, my, 292, my + 16, '#475569', 4);
            massBlock(292, my + 16, 76, 54, opts.massText || 'm', '#93c5fd');
            if (opts.oscillate) {
                line(238, 84 + 118 + 70, 386, 84 + 118 + 70, '#16a34a', 2, [7, 5]);
                txt('VTCB', 402, 84 + 118 + 70, 11.5, '#166534');
                arrow(292, my + 86, 292, my + 86 + Math.cos(t * (2.2 + R * 2.6)) * 30, '#dc2626', 3.4);
                stopwatch(500, 150, 'đo chu kì T');
            } else {
                arrow(356, 84, 356, my + 16, '#2563eb', 3);
                txt('Δl', 374, (84 + my) / 2, 14, '#2563eb');
                massBlock(470, TABLE - 52, 64, 52, 'quả cân', '#fca5a5');
                massBlock(470, TABLE - 96, 52, 44, '', '#93c5fd');
                label('Bộ quả cân', 470, TABLE - 128, 470, TABLE - 92, 'center');
            }
            label('Giá đỡ + kẹp', 150, 36, 210, 84, 'center');
            label('Lò xo', 226, 140, 274, 150, 'right');
            label('Thước đo độ dãn', 392, 96, 338, 130);
            label('Quả nặng', 292, my + 96, 292, my + 70, 'center');
        }
        function sceneForceTable() {
            caption('Tổng hợp lực: hợp lực là đường chéo hình bình hành');
            shadow(310, 360);
            ctx.save();
            ctx.fillStyle = '#e7f1fd'; ctx.strokeStyle = '#64748b'; ctx.lineWidth = 2.6;
            ctx.beginPath(); ctx.ellipse(310, 214, 196, 128, 0, 0, 7); ctx.fill(); ctx.stroke();
            ctx.strokeStyle = 'rgba(100,116,139,.45)'; ctx.lineWidth = 1.2;
            for (var a = 0; a < 12; a++) {
                var ang = a / 12 * Math.PI * 2;
                line(310, 214, 310 + Math.cos(ang) * 192, 214 + Math.sin(ang) * 124, 'rgba(100,116,139,.4)', 1.2);
            }
            ctx.restore();
            var cx2 = 310, cy = 214;
            var ang = (1 - R) * 2.4 + 0.25;
            var f1 = [cx2 + 128, cy - 66];
            var f2 = [cx2 + Math.cos(-ang) * 128, cy + Math.sin(-ang) * 86];
            var sum = [f1[0] + f2[0] - cx2, f1[1] + f2[1] - cy];
            line(f1[0], f1[1], sum[0], sum[1], '#94a3b8', 2, [6, 5]);
            line(f2[0], f2[1], sum[0], sum[1], '#94a3b8', 2, [6, 5]);
            arrow(cx2, cy, f1[0], f1[1], '#dc2626', 4); txt('F₁', f1[0] + 14, f1[1] - 8, 15, '#dc2626');
            arrow(cx2, cy, f2[0], f2[1], '#2563eb', 4); txt('F₂', f2[0] + 14, f2[1] + 8, 15, '#2563eb');
            arrow(cx2, cy, sum[0], sum[1], '#16a34a', 4.6); txt('F hợp', sum[0] + 26, sum[1], 14, '#166534');
            ctx.fillStyle = '#1e293b'; ctx.beginPath(); ctx.arc(cx2, cy, 7, 0, 7); ctx.fill();
            [f1, f2].forEach(function (p, i) {
                ctx.save(); ctx.translate(p[0], p[1]); ctx.rotate(Math.atan2(p[1] - cy, p[0] - cx2));
                ctx.fillStyle = '#f8fafc'; ctx.strokeStyle = '#334155'; ctx.lineWidth = 2;
                ctx.fillRect(4, -11, 52, 22); ctx.strokeRect(4, -11, 52, 22);
                txt('lực kế', 30, 0, 10, '#334155');
                ctx.restore();
            });
            label('Bảng lực + thước đo góc', 310, 56, 310, 96, 'center');
            label('Điểm đồng quy', 214, 286, cx2 - 8, cy + 8, 'right');
        }
        function sceneLever() {
            caption('Đòn bẩy cân bằng: F₁d₁ = F₂d₂');
            var tilt = (R - 0.5) * 0.22 + Math.sin(t * 1.6) * 0.012;
            ctx.save(); ctx.translate(310, 176); ctx.rotate(tilt);
            ctx.fillStyle = '#b08968'; ctx.fillRect(-238, -9, 476, 18);
            ctx.strokeStyle = '#7f5539'; ctx.lineWidth = 2.2; ctx.strokeRect(-238, -9, 476, 18);
            ctx.strokeStyle = 'rgba(90,55,25,.7)'; ctx.lineWidth = 1.4;
            for (var m = -220; m <= 220; m += 22) line(m, -9, m, m % 110 === 0 ? 6 : -1, 'rgba(90,55,25,.7)', 1.4);
            ctx.restore();
            /* điểm tựa */
            ctx.fillStyle = '#475569';
            ctx.beginPath(); ctx.moveTo(310, 176); ctx.lineTo(268, TABLE); ctx.lineTo(352, TABLE); ctx.closePath(); ctx.fill();
            ctx.fillStyle = '#334155'; ctx.beginPath(); ctx.arc(310, 176, 9, 0, 7); ctx.fill();
            var d1 = 90 + R * 110;
            var lx = 310 - d1 * Math.cos(tilt), ly = 176 - d1 * Math.sin(tilt) * -1;
            ly = 176 + Math.sin(tilt) * -d1;
            var rx = 310 + 118 * Math.cos(tilt), ry = 176 + Math.sin(tilt) * 118;
            line(lx, ly + 9, lx, ly + 40, '#334155', 3);
            massBlock(lx, ly + 40, 58, 48, 'F₁=2N', '#93c5fd');
            line(rx, ry + 9, rx, ry + 40, '#334155', 3);
            massBlock(rx, ry + 40, 66, 56, 'F₂=4N', '#fca5a5');
            arrow(310 - d1, 128, 310, 128, '#2563eb', 2.6); txt('d₁', 310 - d1 / 2, 112, 14, '#2563eb');
            arrow(310, 128, rx, 128, '#dc2626', 2.6); txt('d₂', (310 + rx) / 2, 112, 14, '#dc2626');
            label('Thanh đòn bẩy có vạch chia', 310, 62, 310, 168, 'center');
            label('Điểm tựa', 310, TABLE - 44, 310, TABLE - 70, 'center');
        }
        function sceneStairs() {
            caption('Công suất người chạy cầu thang: P = mgh/t');
            ctx.save();
            ctx.fillStyle = '#cbd5e1'; ctx.strokeStyle = '#64748b'; ctx.lineWidth = 2;
            for (var i = 0; i < 7; i++) {
                var sx = 110 + i * 56, sy = TABLE - i * 34;
                ctx.fillRect(sx, sy - 34, 56, 34 + i * 0);
                ctx.strokeRect(sx, sy - 34, 56, 34);
                ctx.fillStyle = '#94a3b8'; ctx.fillRect(sx, sy - 34, 56, 7); ctx.fillStyle = '#cbd5e1';
            }
            ctx.restore();
            var prog = (t * 0.32) % 1;
            var step = prog * 6.4;
            var px = 138 + step * 56, py = TABLE - Math.floor(step) * 34 - 34;
            var bounce = Math.abs(Math.sin(t * 9)) * 7;
            ctx.save(); ctx.translate(px, py - bounce);
            ctx.strokeStyle = '#1e3a8a'; ctx.lineWidth = 5; ctx.lineCap = 'round';
            ctx.beginPath(); ctx.arc(0, -58, 11, 0, 7); ctx.fillStyle = '#fcd9b8'; ctx.fill(); ctx.stroke();
            line(0, -47, 4, -18, '#2563eb', 6);
            line(4, -18, -12 + Math.sin(t * 9) * 13, 0, '#1e3a8a', 5);
            line(4, -18, 16 - Math.sin(t * 9) * 13, -4, '#1e3a8a', 5);
            line(1, -40, -16 - Math.sin(t * 9) * 10, -24, '#2563eb', 5);
            line(1, -40, 18 + Math.sin(t * 9) * 10, -28, '#2563eb', 5);
            ctx.restore();
            ruler(86, TABLE - 204, 204, true);
            arrow(520, TABLE - 204, 520, TABLE, '#16a34a', 3);
            txt('h', 538, TABLE - 102, 15, '#166534');
            stopwatch(556, 104, 'đo thời gian t');
            balance(120, TABLE + 2, 'm kg');
            label('Cầu thang', 310, 52, 330, TABLE - 150, 'center');
            label('Thước đo chiều cao', 60, TABLE - 226, 84, TABLE - 190, 'right');
        }
        function sceneIncline() {
            caption('Mặt phẳng nghiêng / ròng rọc: kéo vật lên tốn lực nhỏ hơn trọng lượng');
            var x1 = 96, y1 = TABLE, x2 = 452, y2 = TABLE - 196;
            ctx.save();
            ctx.fillStyle = '#d6c7b2';
            ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x2, y2); ctx.lineTo(x2, y1); ctx.closePath(); ctx.fill();
            ctx.strokeStyle = '#92400e'; ctx.lineWidth = 3; ctx.stroke();
            ctx.restore();
            var k = 0.3 + R * 0.45 + Math.sin(t * 1.1) * 0.03;
            var bx = lerp(x1, x2, k), by = lerp(y1, y2, k);
            var ang = Math.atan2(y2 - y1, x2 - x1);
            ctx.save(); ctx.translate(bx, by); ctx.rotate(ang);
            massBlock(0, -58, 84, 58, 'vật nặng', '#93c5fd');
            ctx.restore();
            /* ròng rọc đỉnh + dây + lực kế */
            ctx.fillStyle = '#334155'; ctx.beginPath(); ctx.arc(x2 + 8, y2 - 8, 19, 0, 7); ctx.fill();
            ctx.fillStyle = '#cbd5e1'; ctx.beginPath(); ctx.arc(x2 + 8, y2 - 8, 8, 0, 7); ctx.fill();
            line(bx + 30, by - 44, x2 + 2, y2 - 22, '#334155', 3);
            line(x2 + 26, y2 - 8, x2 + 26, y2 + 92, '#334155', 3);
            massBlock(x2 + 26, y2 + 92, 56, 48, 'F', '#fca5a5');
            arrow(bx, by - 66, bx + Math.cos(ang) * 74, by - 66 + Math.sin(ang) * 74, '#dc2626', 3.6);
            txt('F kéo', bx + 62, by - 96, 13, '#dc2626');
            arrow(bx, by - 20, bx, by + 34, '#2563eb', 3.4);
            txt('P = mg', bx + 34, by + 22, 12.5, '#2563eb');
            ruler(110, TABLE + 20, 330, false);
            label('Mặt phẳng nghiêng', 220, TABLE - 44, 240, TABLE - 84, 'center');
            label('Ròng rọc', x2 + 52, y2 - 44, x2 + 20, y2 - 16);
            label('Lực kéo / quả cân', x2 + 26, y2 + 162, x2 + 26, y2 + 140, 'center');
        }
        function scenePendulum() {
            caption('Con lắc đơn: T = 2π√(L/g), đo thời gian 10 dao động');
            stand(150, 52);
            clampArm(150, 76, 320);
            ruler(356, 76, 216, true);
            var T = 1.4 + R * 1.6;
            var th = 0.5 * Math.cos(2 * Math.PI * t / T);
            var L = 216, px = 320 + Math.sin(th) * L, py = 76 + Math.cos(th) * L;
            ctx.save(); ctx.strokeStyle = 'rgba(100,116,139,.4)'; ctx.lineWidth = 2; ctx.setLineDash([6, 6]);
            ctx.beginPath(); ctx.arc(320, 76, L, Math.PI / 2 - 0.5, Math.PI / 2 + 0.5); ctx.stroke();
            ctx.restore();
            line(320, 76, px, py, '#334155', 2.6);
            var g = ctx.createRadialGradient(px - 6, py - 7, 3, px, py, 22);
            g.addColorStop(0, '#f8fafc'); g.addColorStop(0.55, '#94a3b8'); g.addColorStop(1, '#475569');
            ctx.fillStyle = g; ctx.beginPath(); ctx.arc(px, py, 21, 0, 7); ctx.fill();
            ctx.strokeStyle = '#334155'; ctx.lineWidth = 2.2; ctx.stroke();
            line(320, 76, 320, 76 + L, '#94a3b8', 1.6, [5, 5]);
            txt('α', 336, 116, 14, '#dc2626');
            stopwatch(508, 168, 'đo 10 chu kì');
            label('Giá đỡ + kẹp', 150, 36, 230, 76, 'center');
            label('Dây treo dài L', 238, 170, 300, 180, 'right');
            label('Quả nặng', px, py + 44, px, py + 22, 'center');
            label('Thước đo L', 420, 92, 362, 140);
        }
        function sceneStandingWave() {
            caption('Sóng dừng trên dây: nút đứng yên, bụng dao động mạnh');
            stand(96, 78);
            /* máy phát tần số */
            shadow(150, 110);
            ctx.fillStyle = '#1e293b';
            ctx.beginPath();
            if (ctx.roundRect) ctx.roundRect(104, TABLE - 86, 96, 62, 10); else ctx.rect(104, TABLE - 86, 96, 62);
            ctx.fill();
            ctx.fillStyle = '#dcfce7'; ctx.fillRect(116, TABLE - 76, 52, 24);
            txt((10 + R * 40).toFixed(0) + ' Hz', 142, TABLE - 63, 12.5, '#166534');
            ctx.fillStyle = '#f59e0b'; ctx.beginPath(); ctx.arc(184, TABLE - 64, 9, 0, 7); ctx.fill();
            line(150, TABLE - 86, 150, 196, '#475569', 6);
            ctx.fillStyle = '#334155'; ctx.beginPath(); ctx.arc(150, 196, 8, 0, 7); ctx.fill();
            stand(540, 120);
            clampArm(540, 196, 492);
            var x1 = 150, x2 = 492, y = 196, loops = 2 + Math.round(R * 3);
            ctx.save(); ctx.strokeStyle = 'rgba(37,99,235,.3)'; ctx.lineWidth = 2.4;
            [-1, 1].forEach(function (s) {
                ctx.beginPath();
                for (var px = x1; px <= x2; px += 4) {
                    var py = y + s * 58 * Math.abs(Math.sin(Math.PI * loops * (px - x1) / (x2 - x1)));
                    px === x1 ? ctx.moveTo(px, py) : ctx.lineTo(px, py);
                }
                ctx.stroke();
            });
            ctx.strokeStyle = '#2563eb'; ctx.lineWidth = 4; ctx.beginPath();
            for (var px = x1; px <= x2; px += 4) {
                var py2 = y + 58 * Math.sin(Math.PI * loops * (px - x1) / (x2 - x1)) * Math.cos(t * 7);
                px === x1 ? ctx.moveTo(px, py2) : ctx.lineTo(px, py2);
            }
            ctx.stroke(); ctx.restore();
            for (var n = 0; n <= loops; n++) {
                var nx = x1 + (x2 - x1) * n / loops;
                ctx.fillStyle = '#dc2626'; ctx.beginPath(); ctx.arc(nx, y, 5.4, 0, 7); ctx.fill();
                if (n === 1) txt('nút', nx, y + 24, 11.5, '#dc2626');
                if (n < loops) txt('bụng', x1 + (x2 - x1) * (n + 0.5) / loops, y - 76, 11.5, '#2563eb');
            }
            ruler(170, TABLE + 18, 300, false);
            label('Máy phát tần số', 150, TABLE - 116, 150, TABLE - 88, 'center');
            label('Dây đàn hồi', 320, 96, 320, 150, 'center');
            label('Đầu cố định', 540, 150, 500, 190, 'center');
        }
        function sceneResonance() {
            caption('Cộng hưởng âm: âm thoa trên miệng ống, cột khí kêu to nhất');
            /* ống cộng hưởng trong bình nước */
            beaker(216, TABLE - 150, 188, 150, 0.62, 'rgba(186,230,253,.9)', 'rgba(56,189,248,.85)', 0);
            var tubeX = 310, waterY = TABLE - 150 + 150 * 0.38;
            var colH = 60 + R * 92;
            ctx.save();
            ctx.fillStyle = 'rgba(224,242,254,.4)'; ctx.fillRect(tubeX - 27, 108, 54, TABLE - 130);
            ctx.strokeStyle = GLASS; ctx.lineWidth = 2.6; ctx.strokeRect(tubeX - 27, 108, 54, TABLE - 130);
            ctx.fillStyle = 'rgba(56,189,248,.8)';
            ctx.fillRect(tubeX - 24, TABLE - 22 - colH * 0.4, 48, colH * 0.4);
            ctx.restore();
            /* sóng âm trong cột khí */
            ctx.save(); ctx.strokeStyle = 'rgba(37,99,235,.75)'; ctx.lineWidth = 2.6; ctx.beginPath();
            for (var py = 116; py < TABLE - 30; py += 4) {
                var px = tubeX + Math.sin((py - 116) / 26 - t * 8) * 15 * Math.sin((py - 116) / (TABLE - 146) * Math.PI);
                py === 116 ? ctx.moveTo(px, py) : ctx.lineTo(px, py);
            }
            ctx.stroke(); ctx.restore();
            /* âm thoa */
            ctx.save(); ctx.translate(tubeX, 96);
            ctx.strokeStyle = '#475569'; ctx.lineWidth = 7; ctx.lineCap = 'round';
            var vib = Math.sin(t * 42) * 2.2;
            line(-17 + vib, -52, -17, 6, '#475569', 7);
            line(17 - vib, -52, 17, 6, '#475569', 7);
            ctx.beginPath(); ctx.arc(0, 6, 17, 0, Math.PI); ctx.stroke();
            line(0, 22, 0, 40, '#334155', 7);
            ctx.restore();
            for (var i = 0; i < 3; i++) {
                ctx.save(); ctx.strokeStyle = 'rgba(37,99,235,' + (0.65 - i * 0.18) + ')'; ctx.lineWidth = 2.6;
                ctx.beginPath(); ctx.arc(tubeX, 66, 34 + i * 20 + Math.sin(t * 6) * 3, -0.7, 0.7); ctx.stroke();
                ctx.beginPath(); ctx.arc(tubeX, 66, 34 + i * 20 + Math.sin(t * 6) * 3, Math.PI - 0.7, Math.PI + 0.7); ctx.stroke();
                ctx.restore();
            }
            ruler(438, 108, 210, true);
            label('Âm thoa', tubeX, 30, tubeX, 52, 'center');
            label('Ống cộng hưởng', 168, 140, 282, 170, 'right');
            label('Bình nước nâng/hạ cột khí', 310, TABLE - 186, 250, waterY + 26, 'center');
            label('Thước đo chiều dài cột khí', 520, 120, 444, 170);
        }
        function sceneCircuitBasic(opts) {
            caption(opts.caption);
            var bat = batteryPack(120, TABLE - 42, opts.volts || '6V');
            /* vòng mạch chữ nhật */
            wire([[96, TABLE - 72], [96, 118], [470, 118]], '#dc2626', true);
            wire([[470, 118], [524, 118], [524, TABLE - 72], [144, TABLE - 72]], '#1e293b', true);
            /* khóa K */
            ctx.fillStyle = '#334155';
            ctx.beginPath(); ctx.arc(210, 118, 5, 0, 7); ctx.fill();
            ctx.beginPath(); ctx.arc(252, 118, 5, 0, 7); ctx.fill();
            line(210, 118, 248, 96, '#334155', 4.4);
            txt('khóa K', 231, 82, 11.5, '#334155');
            if (opts.resistors) {
                var par = opts.parallel || 0;
                resistorBox(340, 118, 'R₁ = 10 Ω');
                resistorBox(470, 118 - par * 0, 'R₂ = 20 Ω');
                if (par > 0.02) {
                    /* nhánh song song hiện dần: dây vòng qua R2 xuống nhánh dưới */
                    ctx.save(); ctx.globalAlpha = par;
                    wire([[306, 118], [306, 168], [524, 168], [524, 118]], '#16a34a', true);
                    txt('nhánh song song', 415, 186, 12, '#166534');
                    ctx.restore();
                }
                if (par < 0.98) txt('nối tiếp: I qua cả R₁, R₂', 405, 186, 12, '#475569');
                meterDial(524, 216, 38, 0.2 + R * 0.7, 'A', 'ampe kế');
                meterDial(340, 216, 38, 0.25 + R * 0.65, 'V', 'vôn kế');
                wire([[306, 118], [306, 196], [306, 216]], '#2563eb', false);
                wire([[374, 216], [374, 118]], '#2563eb', false);
                label(par > 0.5 ? 'Mắc song song' : 'Mắc nối tiếp', 405, 62, 405, 104, 'center');
            } else if (opts.bulb) {
                bulbLamp(404, 118, opts.bulbGlow === undefined ? 0.25 + R * 0.75 : opts.bulbGlow);
                label('Bóng đèn', 404, 62, 404, 92, 'center');
                meterDial(524, 216, 38, 0.2 + R * 0.75, 'A', 'ampe kế');
                meterDial(300, 216, 38, 0.3 + R * 0.6, 'V', 'vôn kế');
                wire([[378, 118], [278, 196]], '#2563eb', false);
                wire([[430, 118], [322, 196]], '#2563eb', false);
                stopwatch(150, 196, 'đo thời gian');
            } else {
                resistorBox(356, 118, 'điện trở R');
                /* biến trở */
                ctx.save();
                ctx.fillStyle = '#fef3c7'; ctx.strokeStyle = '#b45309'; ctx.lineWidth = 2.4;
                ctx.beginPath();
                if (ctx.roundRect) ctx.roundRect(428, 100, 84, 36, 7); else ctx.rect(428, 100, 84, 36);
                ctx.fill(); ctx.stroke();
                ctx.strokeStyle = '#92400e'; ctx.lineWidth = 2.6; ctx.beginPath();
                for (var i = 0; i < 9; i++) ctx.lineTo(436 + i * 8.6, 118 + (i % 2 ? 9 : -9));
                ctx.stroke();
                var sx = 436 + R * 66;
                arrow(sx, 88, sx, 104, '#dc2626', 3.4);
                txt('biến trở', 470, 152, 11.5, '#92400e');
                ctx.restore();
                meterDial(524, 222, 38, 0.15 + R * 0.8, 'A', 'ampe kế nối tiếp');
                meterDial(356, 222, 38, 0.2 + R * 0.7, 'V', 'vôn kế song song');
                wire([[322, 118], [322, 202]], '#2563eb', false);
                wire([[390, 202], [390, 118]], '#2563eb', false);
            }
            label('Nguồn điện', 120, TABLE - 108, 120, TABLE - 78, 'center');
            label('Dây nối', 150, 150, 100, 170, 'right');
        }
        function sceneCapacitor() {
            caption('Tụ điện: hai bản kim loại tích điện trái dấu');
            var bat = batteryPack(110, TABLE - 42, '12V');
            /* hai bản tụ */
            var px = 330, py = 176;
            ctx.fillStyle = '#dc2626'; ctx.fillRect(px - 66, py - 78, 13, 156);
            ctx.fillStyle = '#2563eb'; ctx.fillRect(px + 53, py - 78, 13, 156);
            ctx.strokeStyle = '#1e293b'; ctx.lineWidth = 2;
            ctx.strokeRect(px - 66, py - 78, 13, 156); ctx.strokeRect(px + 53, py - 78, 13, 156);
            for (var i = 0; i < 7; i++) {
                var yy = py - 62 + i * 21;
                txt('+', px - 38, yy, 16, '#dc2626');
                txt('−', px + 38, yy, 16, '#2563eb');
                arrow(px - 24, yy, px + 24, yy, 'rgba(100,116,139,.65)', 2);
            }
            txt('điện trường E', px, py + 104, 12.5, '#475569');
            wire([[86, TABLE - 72], [86, py - 40], [px - 66, py - 40]], '#dc2626', true);
            wire([[px + 66, py - 40], [500, py - 40], [500, TABLE - 72], [134, TABLE - 72]], '#1e293b', true);
            meterDial(500, 216, 38, 0.2 + R * 0.7, 'V', 'vôn kế');
            label('Bản tụ (+)', px - 66, py - 108, px - 60, py - 78, 'center');
            label('Bản tụ (−)', px + 66, py - 108, px + 60, py - 78, 'center');
            label('Lớp điện môi', px, 52, px, py - 60, 'center');
            label('Nguồn nạp điện', 110, TABLE - 108, 110, TABLE - 78, 'center');
        }
        function sceneOersted() {
            caption('Oersted: dòng điện làm kim nam châm lệch khỏi hướng Bắc');
            /* dây dẫn thẳng đứng xuyên bàn */
            ctx.fillStyle = '#b45309'; ctx.fillRect(304, 58, 12, TABLE - 58);
            ctx.strokeStyle = '#92400e'; ctx.lineWidth = 2; ctx.strokeRect(304, 58, 12, TABLE - 58);
            arrow(310, 150, 310, 96, '#dc2626', 4);
            txt('I', 332, 120, 16, '#dc2626');
            /* đường sức tròn */
            [58, 96, 134].forEach(function (rr, idx) {
                ctx.save(); ctx.strokeStyle = 'rgba(37,99,235,' + (0.75 - idx * 0.18) + ')'; ctx.lineWidth = 2.6;
                ctx.beginPath(); ctx.ellipse(310, 222, rr, rr * 0.42, 0, 0, 7); ctx.stroke();
                var a = t * 1.4 + idx;
                var ex = 310 + Math.cos(a) * rr, ey = 222 + Math.sin(a) * rr * 0.42;
                ctx.fillStyle = '#2563eb'; ctx.beginPath(); ctx.arc(ex, ey, 4, 0, 7); ctx.fill();
                ctx.restore();
            });
            /* la bàn */
            [[196, 252], [424, 252], [310, 308]].forEach(function (p, idx) {
                ctx.save(); shadow(p[0], 74);
                ctx.fillStyle = '#f8fafc'; ctx.strokeStyle = '#334155'; ctx.lineWidth = 2.4;
                ctx.beginPath(); ctx.arc(p[0], p[1], 34, 0, 7); ctx.fill(); ctx.stroke();
                txt('B', p[0], p[1] - 24, 11, '#64748b');
                var base = idx === 0 ? Math.PI / 2 : idx === 1 ? -Math.PI / 2 : Math.PI;
                var ang = lerp(-Math.PI / 2, base, R) + Math.sin(t * 3 + idx) * 0.04;
                ctx.translate(p[0], p[1]); ctx.rotate(ang);
                ctx.fillStyle = '#dc2626';
                ctx.beginPath(); ctx.moveTo(24, 0); ctx.lineTo(-6, -6); ctx.lineTo(-6, 6); ctx.closePath(); ctx.fill();
                ctx.fillStyle = '#2563eb';
                ctx.beginPath(); ctx.moveTo(-24, 0); ctx.lineTo(6, -6); ctx.lineTo(6, 6); ctx.closePath(); ctx.fill();
                ctx.restore();
            });
            var bat = batteryPack(512, TABLE - 42, '');
            wire([[316, 66], [512, 66], [512, TABLE - 72]], '#dc2626', true);
            wire([[304, TABLE - 20], [140, TABLE - 20], [140, TABLE - 66], [488, TABLE - 66]], '#1e293b', true);
            label('Dây dẫn thẳng có dòng điện', 310, 36, 310, 60, 'center');
            label('Kim nam châm lệch', 140, 196, 176, 232, 'center');
            label('Đường sức từ tròn', 470, 160, 430, 196);
            label('Nguồn + biến trở', 512, TABLE - 108, 512, TABLE - 78, 'center');
        }
        function sceneMagneticForce() {
            caption('Lực từ lên dây dẫn: F = BIl, dây bị đẩy lệch');
            /* nam châm chữ U */
            ctx.save(); shadow(310, 300);
            ctx.fillStyle = '#dc2626'; ctx.fillRect(196, 128, 228, 44);
            ctx.fillStyle = '#2563eb'; ctx.fillRect(196, 128, 52, 150); ctx.fillRect(372, 128, 52, 150);
            ctx.strokeStyle = '#1e293b'; ctx.lineWidth = 2.4;
            ctx.strokeRect(196, 128, 228, 44); ctx.strokeRect(196, 128, 52, 150); ctx.strokeRect(372, 128, 52, 150);
            txt('N', 222, 252, 17, '#fff'); txt('S', 398, 252, 17, '#fff');
            ctx.restore();
            for (var i = 0; i < 5; i++) {
                var yy = 196 + i * 20;
                arrow(254, yy, 366, yy, 'rgba(37,99,235,.55)', 2.4);
            }
            txt('B', 310, 188, 14, '#2563eb');
            /* dây treo đu đưa */
            var swing = Math.sin(t * 2.2) * 8 + R * 44;
            line(262, 76, 262 + swing * 0.4, 238, '#334155', 2.6);
            line(358, 76, 358 + swing * 0.4, 238, '#334155', 2.6);
            ctx.fillStyle = '#b45309';
            ctx.fillRect(252 + swing * 0.4, 232, 116, 13);
            ctx.strokeStyle = '#92400e'; ctx.lineWidth = 2; ctx.strokeRect(252 + swing * 0.4, 232, 116, 13);
            txt('dây dẫn', 310 + swing * 0.4, 262, 11.5, '#92400e');
            arrow(310 + swing * 0.4, 224, 310 + swing * 0.4 + 56, 224, '#dc2626', 4);
            txt('F', 386 + swing * 0.4, 212, 15, '#dc2626');
            txt('I ⊙', 310 + swing * 0.4, 206, 13, '#b45309');
            stand(150, 60); clampArm(150, 76, 262);
            var bat = batteryPack(512, TABLE - 42, '');
            wire([[358, 76], [512, 76], [512, TABLE - 72]], '#dc2626', true);
            label('Nam châm chữ U', 310, 96, 310, 128, 'center');
            label('Dây dẫn treo tự do', 150, 150, 252 + swing * 0.4, 232, 'center');
            label('Nguồn điện', 512, TABLE - 108, 512, TABLE - 78, 'center');
        }
        function sceneInduction() {
            caption('Cảm ứng điện từ: nam châm chuyển động → điện kế lệch');
            coilSpring(330, 196, 150, 128, 7);
            ctx.fillStyle = 'rgba(254,243,199,.35)';
            ctx.beginPath(); ctx.ellipse(330, 196, 82, 70, 0, 0, 7); ctx.fill();
            var mx = 150 + (0.5 + 0.5 * Math.sin(t * 1.8)) * (70 + R * 60);
            barMagnet(mx, 196, 128, 42, 0);
            arrow(mx + 76, 150, mx + 116, 150, '#dc2626', 3.4);
            arrow(mx + 116, 242, mx + 76, 242, '#2563eb', 3.4);
            meterDial(512, 196, 42, 0.5 + Math.cos(t * 1.8) * (0.18 + R * 0.3), 'mA', 'điện kế nhạy');
            wire([[398, 150], [470, 150], [486, 168]], '#b45309', true);
            wire([[398, 242], [470, 242], [486, 224]], '#b45309', true);
            stand(330, 84); clampArm(330, 110, 330);
            line(330, 110, 330, 128, '#475569', 5);
            label('Nam châm thẳng đưa ra/vào', 150, 96, 150, 168, 'center');
            label('Cuộn dây', 330, 84, 330, 128, 'center');
            label('Điện kế lệch hai phía', 512, 112, 512, 152, 'center');
            txt('từ thông biến thiên → dòng cảm ứng', 310, TABLE - 18, 12.5, '#1e3a8a');
        }
        function sceneRefraction() {
            caption('Khúc xạ: tia sáng gãy khúc tại mặt phân cách');
            /* bản bán trụ */
            ctx.save(); shadow(310, 260);
            var g = ctx.createLinearGradient(190, 120, 430, 300);
            g.addColorStop(0, 'rgba(186,230,253,.75)'); g.addColorStop(1, 'rgba(56,189,248,.55)');
            ctx.beginPath(); ctx.arc(310, 218, 122, Math.PI, 0); ctx.closePath();
            ctx.fillStyle = g; ctx.fill(); ctx.strokeStyle = '#0284c7'; ctx.lineWidth = 2.8; ctx.stroke();
            ctx.restore();
            line(120, 218, 500, 218, '#64748b', 2, [7, 5]);
            line(310, 84, 310, 322, '#94a3b8', 2, [7, 5]);
            txt('pháp tuyến', 356, 96, 11.5, '#64748b');
            var inc = 0.35 + R * 0.75;
            var sx = 310 - Math.sin(inc) * 190, sy = 218 - Math.cos(inc) * 190;
            rayLine(sx, sy, 310, 218, '#f59e0b');
            var refr = Math.asin(Math.sin(inc) / 1.5);
            rayLine(310, 218, 310 + Math.sin(refr) * 150, 218 + Math.cos(refr) * 96, '#dc2626');
            rayLine(310, 218, 310 + Math.sin(inc) * 170, 218 - Math.cos(inc) * 120, 'rgba(100,116,139,.55)');
            lightBox(sx - 26, sy - 6, '#fde047');
            /* thước đo góc */
            ctx.save(); ctx.strokeStyle = '#94a3b8'; ctx.lineWidth = 2;
            ctx.beginPath(); ctx.arc(310, 218, 158, Math.PI, 0); ctx.stroke();
            for (var a = 0; a <= 18; a++) {
                var ang = Math.PI + a / 18 * Math.PI;
                line(310 + Math.cos(ang) * 148, 218 + Math.sin(ang) * 148,
                     310 + Math.cos(ang) * 160, 218 + Math.sin(ang) * 160, '#94a3b8', 1.6);
            }
            ctx.restore();
            txt('i', 310 - Math.sin(inc / 2) * 74, 218 - Math.cos(inc / 2) * 74, 15, '#b45309');
            txt('r', 310 + Math.sin(refr / 2) * 64, 218 + Math.cos(refr / 2) * 54, 15, '#dc2626');
            label('Bản thủy tinh bán trụ', 310, TABLE - 28, 310, 300, 'center');
            label('Tia tới', sx + 10, sy - 52, sx + 44, sy + 30, 'center');
            label('Tia khúc xạ', 452, 300, 386, 282);
        }
        function sceneLens() {
            caption('Thấu kính hội tụ: vật AB cho ảnh thật A′B′ trên màn');
            line(56, 216, 574, 216, '#94a3b8', 2, [8, 6]);
            txt('trục chính', 560, 202, 11, '#64748b');
            /* giá quang học */
            ctx.fillStyle = '#cbd5e1'; ctx.fillRect(56, TABLE - 26, 518, 12);
            ctx.strokeStyle = '#64748b'; ctx.lineWidth = 2; ctx.strokeRect(56, TABLE - 26, 518, 12);
            ruler(70, TABLE + 14, 470, false);
            var lensX = 320, axisY = 216;
            convexLens(lensX, axisY, 168);
            /* vật sáng AB */
            var objX = 150, objH = 78;
            ctx.save();
            var og = ctx.createRadialGradient(objX, axisY - objH, 2, objX, axisY - objH, 30);
            og.addColorStop(0, 'rgba(253,224,71,.95)'); og.addColorStop(1, 'rgba(253,224,71,0)');
            ctx.fillStyle = og; ctx.beginPath(); ctx.arc(objX, axisY - objH, 30, 0, 7); ctx.fill();
            ctx.restore();
            arrow(objX, axisY, objX, axisY - objH, '#dc2626', 4.4);
            txt('B', objX - 14, axisY - objH, 14, '#dc2626'); txt('A', objX - 14, axisY + 14, 14, '#dc2626');
            line(objX, axisY, objX, TABLE - 26, '#475569', 5);
            /* ảnh */
            var imgX = 452 + R * 60, imgH = objH * (0.55 + R * 0.5);
            screenBoard(imgX + 26, axisY, 190, 0.55);
            arrow(imgX, axisY, imgX, axisY + imgH, '#16a34a', 4.4);
            txt("B′", imgX + 16, axisY + imgH, 14, '#166534'); txt("A′", imgX + 16, axisY - 14, 14, '#166534');
            /* tia sáng */
            rayLine(objX, axisY - objH, lensX, axisY - objH, '#f59e0b');
            rayLine(lensX, axisY - objH, imgX, axisY + imgH, '#f59e0b');
            rayLine(objX, axisY - objH, imgX, axisY + imgH, '#38bdf8');
            rayLine(objX, axisY - objH, lensX, axisY + 44, '#a78bfa');
            rayLine(lensX, axisY + 44, imgX, axisY + imgH, '#a78bfa');
            [[lensX - 104, 'F'], [lensX + 104, "F′"], [lensX, 'O']].forEach(function (p) {
                ctx.fillStyle = '#1e3a8a'; ctx.beginPath(); ctx.arc(p[0], axisY, 4.4, 0, 7); ctx.fill();
                txt(p[1], p[0], axisY + 20, 13, '#1e3a8a');
            });
            label('Vật sáng AB', objX, 84, objX, axisY - objH - 16, 'center');
            label('Thấu kính hội tụ f = 10 cm', lensX, 84, lensX, axisY - 84, 'center');
            label('Màn hứng ảnh', imgX + 26, 84, imgX + 26, axisY - 84, 'center');
            label('Giá quang học có thước', 310, TABLE - 52, 310, TABLE - 28, 'center');
        }
        function scenePrism(opts) {
            caption(opts.caption);
            lightBox(96, 168, '#ffffff');
            rayLine(132, 168, 272, 184, '#f8fafc');
            /* lăng kính */
            ctx.save(); shadow(320, 170);
            var g = ctx.createLinearGradient(252, 96, 388, 272);
            g.addColorStop(0, 'rgba(224,242,254,.92)'); g.addColorStop(1, 'rgba(125,211,252,.55)');
            ctx.beginPath(); ctx.moveTo(320, 92); ctx.lineTo(252, 272); ctx.lineTo(388, 272); ctx.closePath();
            ctx.fillStyle = g; ctx.fill(); ctx.strokeStyle = '#0284c7'; ctx.lineWidth = 3; ctx.stroke();
            ctx.strokeStyle = 'rgba(255,255,255,.85)'; ctx.lineWidth = 4;
            ctx.beginPath(); ctx.moveTo(320, 104); ctx.lineTo(272, 252); ctx.stroke();
            ctx.restore();
            line(320, 272, 320, TABLE - 20, '#475569', 6);
            ctx.fillStyle = '#334155'; ctx.fillRect(282, TABLE - 20, 76, 10);
            var colors = ['#ef4444', '#f97316', '#facc15', '#22c55e', '#3b82f6', '#6366f1', '#a855f7'];
            if (opts.spectrum) {
                colors.forEach(function (c, i) {
                    if (opts.lines && i % 2 === 1) return;
                    rayLine(356, 212, 548, 150 + i * 26 + R * 22, c);
                });
                screenBoard(556, 216, 216, 0.35);
                colors.forEach(function (c, i) {
                    if (opts.lines && i % 2 === 1) { return; }
                    ctx.fillStyle = c; ctx.fillRect(549, 142 + i * 26 + R * 22, 14, opts.lines ? 7 : 24);
                });
                txt(opts.lines ? 'vạch sáng riêng' : 'dải màu liên tục', 556, 84, 12, '#334155');
            }
            label('Ánh sáng trắng', 150, 112, 190, 162, 'center');
            label('Lăng kính thủy tinh', 320, 58, 320, 96, 'center');
            label(opts.screenLabel || 'Màn hứng quang phổ', 556, TABLE - 44, 556, 300, 'center');
            if (opts.lampLabel) label(opts.lampLabel, 96, 226, 96, 198, 'center');
        }
        function sceneGasLaw(opts) {
            caption(opts.caption);
            if (opts.charles) {
                /* ống khí trong chậu nước nóng */
                beaker(150, TABLE - 150, 300, 150, 0.76, 'rgba(254,215,170,.9)', 'rgba(249,115,22,.7)', Math.round(6 + R * 16));
                steam(300, TABLE - 154, 8, 150);
                alcoholLamp(300, TABLE + 2, 0.5 + R * 0.5);
                var tx = 300;
                ctx.save();
                ctx.fillStyle = 'rgba(224,242,254,.4)'; ctx.fillRect(tx - 24, 74, 48, TABLE - 96);
                ctx.strokeStyle = GLASS; ctx.lineWidth = 2.6; ctx.strokeRect(tx - 24, 74, 48, TABLE - 96);
                var dropY = 120 + R * 110;
                ctx.fillStyle = '#475569'; ctx.fillRect(tx - 21, dropY, 42, 13);
                for (var i = 0; i < 16; i++) {
                    var my = 86 + ((rnd(i * 7) + t * 0.14) % 1) * (dropY - 96);
                    ctx.fillStyle = '#dc2626'; ctx.beginPath();
                    ctx.arc(tx + (rnd(i * 3) - 0.5) * 34, my, 4.2, 0, 7); ctx.fill();
                }
                ctx.restore();
                thermometer(396, 84, TABLE - 44, 0.25 + R * 0.7);
                ruler(448, 84, 210, true);
                label('Ống thủy tinh chứa khí', 196, 96, 274, 130, 'right');
                label('Giọt thủy ngân chặn khí', 300, 48, tx, dropY, 'center');
                label('Chậu nước nóng', 180, TABLE - 186, 210, TABLE - 104, 'center');
                label('Nhiệt kế', 452, 76, 402, 120);
                label('Thước đo chiều dài cột khí', 540, 150, 454, 190, 'center');
            } else {
                var px = syringe(96, 196, 330, 0.18 + R * 0.62, 24);
                meterDial(512, 150, 44, 0.85 - R * 0.62, 'atm', 'áp kế');
                wire([[426, 170], [486, 150]], '#475569', false);
                thermometer(160, 262, TABLE - 16, 0.55, '#2563eb');
                txt('T không đổi', 214, TABLE - 44, 12.5, '#2563eb');
                label('Xi lanh kín chứa khí', 240, 116, 220, 160, 'center');
                label('Pít-tông nén khí', px + 8, 116, px + 8, 156, 'center');
                label('Thước đo thể tích', 240, 262, 240, 234, 'center');
                label('Áp kế', 512, 78, 512, 104, 'center');
            }
        }
        function sceneCalorimeter(opts) {
            caption(opts.caption);
            calorimeter(268, TABLE, 196, 168, 0.7, 'rgba(186,230,253,.92)', 'rgba(56,189,248,.85)', opts.bubbles || 0);
            thermometer(330, 66, TABLE - 44, 0.3 + R * 0.65);
            var sx = 232 + Math.sin(t * 2.4) * 24;
            line(sx + 36, 84, sx, TABLE - 40, 'rgba(100,140,180,.95)', 6);
            if (opts.ice) {
                solidChunks(268, TABLE - 118, 5, 'rgba(224,242,254,.96)', R * 0.7);
                label('Nước đá đang tan', 268, 108, 268, TABLE - 122, 'center');
            }
            if (opts.metal) {
                ctx.save(); ctx.translate(452, 128); ctx.rotate(0.5);
                ctx.fillStyle = '#94a3b8'; ctx.fillRect(-26, -20, 52, 40);
                ctx.strokeStyle = '#475569'; ctx.lineWidth = 2.4; ctx.strokeRect(-26, -20, 52, 40);
                txt('kim loại', 0, 0, 11, '#1e293b');
                ctx.restore();
                line(420, 96, 330, 150, '#475569', 4);
                steam(452, 96, 6, 36);
                label('Miếng kim loại nóng', 486, 76, 462, 110, 'center');
            }
            if (opts.heater) {
                wire([[196, TABLE - 120], [120, TABLE - 120], [120, TABLE - 66]], '#dc2626', true);
                var bat = batteryPack(120, TABLE - 34, '');
                label('Dây nung + nguồn', 110, TABLE - 156, 150, TABLE - 116, 'center');
            }
            balance(500, TABLE, 'm g');
            label('Nhiệt lượng kế cách nhiệt', 268, 40, 220, TABLE - 150, 'center');
            label('Nhiệt kế', 386, 66, 336, 110);
            label('Que khuấy', sx + 62, 76, sx + 32, 92);
            label('Cân đo khối lượng', 500, TABLE - 66, 500, TABLE - 38, 'center');
        }
        function sceneRLC() {
            caption('Mạch RLC nối tiếp: cộng hưởng khi I cực đại');
            var bat = batteryPack(104, TABLE - 42, '~');
            txt('máy phát tần số', 104, TABLE - 104, 11.5, '#334155');
            wire([[80, TABLE - 72], [80, 122], [196, 122]], '#dc2626', true);
            resistorBox(232, 122, 'R');
            /* cuộn cảm */
            coilSpring(330, 122, 92, 44, 5);
            txt('cuộn cảm L', 330, 162, 11.5, '#92400e');
            /* tụ điện */
            line(376, 122, 424, 122, '#334155', 3);
            ctx.fillStyle = '#2563eb'; ctx.fillRect(424, 92, 8, 60); ctx.fillRect(442, 92, 8, 60);
            line(450, 122, 524, 122, '#334155', 3);
            txt('tụ điện C', 437, 162, 11.5, '#2563eb');
            wire([[524, 122], [524, TABLE - 72], [128, TABLE - 72]], '#1e293b', true);
            meterDial(524, 222, 38, Math.exp(-Math.pow(R - 0.5, 2) * 14), 'A', 'ampe kế');
            /* đồ thị cộng hưởng */
            ctx.save();
            ctx.fillStyle = 'rgba(255,255,255,.92)'; ctx.strokeStyle = '#bfdbfe'; ctx.lineWidth = 2;
            ctx.beginPath();
            if (ctx.roundRect) ctx.roundRect(196, 196, 216, 118, 10); else ctx.rect(196, 196, 216, 118);
            ctx.fill(); ctx.stroke();
            line(216, 300, 396, 300, '#64748b', 2); line(216, 300, 216, 210, '#64748b', 2);
            txt('f', 402, 300, 12, '#64748b'); txt('I', 206, 208, 12, '#64748b');
            ctx.strokeStyle = '#dc2626'; ctx.lineWidth = 3; ctx.beginPath();
            for (var px = 0; px <= 168; px += 4) {
                var k = px / 168;
                var py = 300 - Math.exp(-Math.pow(k - 0.5, 2) * 16) * 78;
                px === 0 ? ctx.moveTo(216 + px, py) : ctx.lineTo(216 + px, py);
            }
            ctx.stroke();
            var mx = 216 + R * 168, my = 300 - Math.exp(-Math.pow(R - 0.5, 2) * 16) * 78;
            ctx.fillStyle = '#dc2626'; ctx.beginPath(); ctx.arc(mx, my, 5.4, 0, 7); ctx.fill();
            txt('cộng hưởng', 304, 212, 11.5, '#991b1b');
            ctx.restore();
            label('Nguồn xoay chiều', 104, TABLE - 132, 104, TABLE - 104, 'center');
        }
        function sceneTransformer() {
            caption('Máy biến áp: hai cuộn dây trên lõi thép, U₂/U₁ = N₂/N₁');
            /* lõi thép chữ nhật */
            ctx.save(); shadow(310, 330);
            ctx.fillStyle = '#cbd5e1'; ctx.strokeStyle = '#64748b'; ctx.lineWidth = 3;
            ctx.beginPath();
            if (ctx.roundRect) ctx.roundRect(176, 96, 268, 196, 14); else ctx.rect(176, 96, 268, 196);
            ctx.fill(); ctx.stroke();
            ctx.fillStyle = '#f5faff';
            ctx.beginPath();
            if (ctx.roundRect) ctx.roundRect(228, 140, 164, 108, 10); else ctx.rect(228, 140, 164, 108);
            ctx.fill(); ctx.stroke();
            ctx.strokeStyle = 'rgba(100,116,139,.5)'; ctx.lineWidth = 1.4;
            for (var i = 0; i < 5; i++) {
                line(184 + i * 7, 100, 184 + i * 7, 288, 'rgba(100,116,139,.45)', 1.4);
                line(408 + i * 7, 100, 408 + i * 7, 288, 'rgba(100,116,139,.45)', 1.4);
            }
            ctx.restore();
            /* cuộn sơ cấp ít vòng, thứ cấp nhiều vòng */
            coilSpring(202, 196, 58, 168, 5);
            coilSpring(418, 196, 58, 168, 11);
            for (var b = 0; b < 6; b++) {
                var prog = (b / 6 + t * 0.3) % 1;
                ctx.strokeStyle = 'rgba(37,99,235,' + (0.75 - prog * 0.5) + ')'; ctx.lineWidth = 2.6;
                ctx.beginPath();
                if (ctx.roundRect) ctx.roundRect(196 + prog * 14, 116 + prog * 10, 228 - prog * 28, 156 - prog * 20, 12);
                ctx.stroke();
            }
            var bat = batteryPack(92, TABLE - 42, '~');
            wire([[92, TABLE - 72], [92, 150], [176, 150]], '#dc2626', true);
            wire([[176, 244], [120, 244], [120, TABLE - 72]], '#1e293b', true);
            meterDial(92, 196, 34, 0.45, 'V', 'U₁');
            meterDial(528, 196, 34, 0.25 + R * 0.65, 'V', 'U₂');
            wire([[444, 150], [512, 150], [512, 168]], '#dc2626', true);
            wire([[444, 244], [544, 244], [544, 224]], '#1e293b', true);
            bulbLamp(528, 292, 0.3 + R * 0.7);
            label('Cuộn sơ cấp N₁ vòng', 202, 66, 202, 112, 'center');
            label('Cuộn thứ cấp N₂ vòng', 418, 66, 418, 112, 'center');
            label('Lõi thép', 310, 316, 310, 292, 'center');
            label('Nguồn xoay chiều', 92, TABLE - 104, 92, TABLE - 78, 'center');
        }
        function sceneYoung() {
            caption('Giao thoa Young: hai khe sáng cho hệ vân trên màn');
            lightBox(84, 196, '#f87171');
            rayLine(120, 196, 252, 196, '#ef4444');
            /* màn chắn khe đôi */
            ctx.fillStyle = '#334155'; ctx.fillRect(252, 84, 14, 224);
            ctx.fillStyle = '#f5faff';
            ctx.fillRect(252, 176, 14, 9); ctx.fillRect(252, 208, 14, 9);
            txt('khe S₁', 232, 180, 11.5, '#334155'); txt('khe S₂', 232, 214, 11.5, '#334155');
            for (var i = -4; i <= 4; i++) {
                var yy = 196 + i * (17 + R * 13);
                rayLine(266, 180, 536, yy, 'rgba(239,68,68,.55)');
                rayLine(266, 212, 536, yy, 'rgba(239,68,68,.35)');
            }
            screenBoard(544, 196, 236, 0.3);
            for (i = -4; i <= 4; i++) {
                var y2 = 196 + i * (17 + R * 13);
                var bright = 1 - Math.abs(i) * 0.16;
                ctx.fillStyle = 'rgba(220,38,38,' + bright + ')';
                ctx.fillRect(537, y2 - 5, 14, 10);
            }
            ruler(300, TABLE + 16, 220, false);
            label('Nguồn laser', 84, 132, 84, 166, 'center');
            label('Màn chắn hai khe', 259, 56, 259, 88, 'center');
            label('Màn hứng vân giao thoa', 500, 64, 540, 92, 'center');
            txt('khoảng vân i = λD/a', 402, 330, 12.5, '#991b1b');
        }
        function scenePhotoelectric() {
            caption('Quang điện: photon UV bật electron khỏi cathode');
            /* đèn UV */
            lightBox(96, 128, '#a78bfa');
            txt('đèn UV', 96, 176, 11.5, '#6d28d9');
            for (var i = 0; i < 4; i++) {
                rayLine(132, 112 + i * 11, 286, 150 + i * 16, '#8b5cf6');
            }
            /* tế bào quang điện */
            ctx.save(); shadow(356, 190);
            ctx.beginPath(); ctx.arc(356, 196, 86, 0, 7); ctx.clip();
            ctx.fillStyle = 'rgba(224,242,254,.4)'; ctx.fillRect(266, 106, 180, 180);
            ctx.restore();
            ctx.beginPath(); ctx.arc(356, 196, 86, 0, 7); glassStroke();
            /* cathode cong + anode */
            ctx.save(); ctx.strokeStyle = '#b45309'; ctx.lineWidth = 9;
            ctx.beginPath(); ctx.arc(392, 196, 62, Math.PI * 0.62, Math.PI * 1.38); ctx.stroke();
            ctx.restore();
            line(392, 150, 392, 242, '#475569', 6);
            txt('K', 316, 140, 14, '#b45309'); txt('A', 406, 140, 14, '#475569');
            for (i = 0; i < 9; i++) {
                var prog = (rnd(i * 7) + t * (0.35 + R * 0.5)) % 1;
                var ex = lerp(330, 388, prog), ey = 150 + rnd(i * 3) * 92 + Math.sin(t * 6 + i) * 4;
                ctx.fillStyle = '#2563eb'; ctx.beginPath(); ctx.arc(ex, ey, 4.2, 0, 7); ctx.fill();
                txt('e⁻', ex, ey - 11, 9.5, '#2563eb');
            }
            meterDial(524, 250, 38, 0.15 + R * 0.8, 'µA', 'điện kế');
            var bat = batteryPack(140, TABLE - 42, '');
            wire([[356, 282], [356, TABLE - 20], [164, TABLE - 20]], '#1e293b', true);
            wire([[392, 242], [392, 306], [506, 288]], '#dc2626', true);
            label('Tế bào quang điện chân không', 356, 76, 356, 112, 'center');
            label('Cathode K', 262, 120, 306, 150, 'right');
            label('Anode A', 452, 120, 398, 150);
            label('Nguồn điện', 140, TABLE - 104, 140, TABLE - 78, 'center');
        }
        function sceneRadioactive() {
            caption('Phóng xạ: số hạt nhân còn lại giảm theo chu kì bán rã');
            var remain = Math.pow(0.5, R * 6);
            var cols = 8, rows = 7, total = cols * rows;
            var alive = Math.round(total * remain);
            shadow(190, 250);
            ctx.fillStyle = 'rgba(255,255,255,.92)'; ctx.strokeStyle = '#bfdbfe'; ctx.lineWidth = 2;
            ctx.beginPath();
            if (ctx.roundRect) ctx.roundRect(64, 84, 252, 226, 12); else ctx.rect(64, 84, 252, 226);
            ctx.fill(); ctx.stroke();
            for (var i = 0; i < total; i++) {
                var gx = 92 + (i % cols) * 28, gy = 112 + Math.floor(i / cols) * 28;
                var on = i < alive;
                ctx.fillStyle = on ? '#7c3aed' : '#cbd5e1';
                ctx.beginPath(); ctx.arc(gx, gy, 9.5, 0, 7); ctx.fill();
                ctx.fillStyle = on ? '#ddd6fe' : '#f1f5f9';
                ctx.beginPath(); ctx.arc(gx - 3, gy - 3, 3.4, 0, 7); ctx.fill();
            }
            txt('Còn ' + alive + '/' + total + ' hạt (' + Math.round(remain * 100) + '%)', 190, 330, 13, '#5b21b6');
            ['α', 'β', 'γ'].forEach(function (s, i) {
                var prog = (t * 0.5 + i * 0.33) % 1;
                var ex = 330 + prog * 66, ey = 140 + i * 52 - prog * 22;
                ctx.fillStyle = ['#dc2626', '#2563eb', '#16a34a'][i];
                ctx.beginPath(); ctx.arc(ex, ey, 5, 0, 7); ctx.fill();
                txt('tia ' + s, ex + 22, ey, 11.5, ['#dc2626', '#2563eb', '#16a34a'][i]);
            });
            /* đồ thị N(t) */
            ctx.save();
            ctx.fillStyle = 'rgba(255,255,255,.94)'; ctx.strokeStyle = '#bfdbfe'; ctx.lineWidth = 2;
            ctx.beginPath();
            if (ctx.roundRect) ctx.roundRect(404, 120, 178, 190, 10); else ctx.rect(404, 120, 178, 190);
            ctx.fill(); ctx.stroke();
            line(428, 286, 566, 286, '#64748b', 2); line(428, 286, 428, 140, '#64748b', 2);
            txt('t', 572, 286, 12, '#64748b'); txt('N', 418, 134, 12, '#64748b');
            ctx.strokeStyle = '#7c3aed'; ctx.lineWidth = 3.2; ctx.beginPath();
            for (var px = 0; px <= 132; px += 4) {
                var py = 286 - Math.pow(0.5, px / 132 * 6) * 136;
                px === 0 ? ctx.moveTo(428 + px, py) : ctx.lineTo(428 + px, py);
            }
            ctx.stroke();
            var mx = 428 + R * 132, my = 286 - remain * 136;
            line(mx, 286, mx, my, '#94a3b8', 1.6, [5, 4]);
            line(428, my, mx, my, '#94a3b8', 1.6, [5, 4]);
            ctx.fillStyle = '#dc2626'; ctx.beginPath(); ctx.arc(mx, my, 5.6, 0, 7); ctx.fill();
            txt('N = N₀(1/2)^(t/T)', 493, 104, 12, '#5b21b6');
            ctx.restore();
            label('Hạt nhân chưa phân rã', 190, 56, 150, 92, 'center');
        }
        function sceneGlucoseCuOH2() {
            var heat = vAmt('dun');
            caption(heat > 0.5 ? 'Đun nóng: kết tủa Cu₂O đỏ gạch lắng xuống'
                               : 'Nhiệt độ thường: phức xanh lam trong suốt');
            shadow(300, 320);
            /* giá đỡ + kẹp giữ một ống nghiệm duy nhất */
            stand(150, 58);
            clampArm(150, 128, 262); clampJaw(292, 128, 34);
            var tx = 292;
            testTube(tx, TABLE - 252, 58, 196, 0.62,
                mix(mix('#93c5fd', '#2563eb', R), '#fdba74', heat * (0.35 + R * 0.65)),
                mix(mix('#3b82f6', '#172554', R), '#c2410c', heat * (0.35 + R * 0.65)),
                Math.round(heat * (4 + R * 16)));
            if (heat > 0.02) precipitate(tx, TABLE - 60, 48, heat * (0.25 + R * 0.75), 'rgba(185,28,28,.95)');
            if (heat > 0.02) steam(tx, TABLE - 258, Math.round(heat * (3 + R * 8)), 36);
            txt(heat > 0.5 ? 'đun nóng' : 'nhiệt độ thường', tx, TABLE - 278, 13.5, heat > 0.5 ? '#b91c1c' : '#1d4ed8');
            /* đèn cồn hiện dần khi bấm Đun nóng */
            if (heat > 0.02) {
                ctx.save(); ctx.globalAlpha = heat;
                alcoholLamp(tx, TABLE + 34, 0.45 + R * 0.55);
                ctx.restore();
                label('Đèn cồn đun nóng', tx + 86, TABLE + 2, tx + 26, TABLE + 18);
            }
            dropper(tx - 92, 74, 'rgba(186,230,253,.95)', TABLE - 252);
            beaker(492, TABLE - 86, 92, 86, 0.62, 'rgba(147,197,253,.92)', 'rgba(29,78,216,.88)', 0);
            label(heat > 0.5 ? 'Kết tủa Cu₂O đỏ gạch' : 'Phức glucose–Cu(OH)₂ xanh lam trong suốt',
                  tx, 44, tx, TABLE - 120, 'center');
            label('Nhỏ NaOH tạo Cu(OH)₂', 356, 60, tx - 76, 84);
            label('Cốc CuSO₄', 538, TABLE - 112, 532, TABLE - 56, 'center');
            label('Kẹp ống nghiệm', 196, 104, 252, 126);
        }
        function sceneElectrolysisNaCl() {
            caption('Điện phân NaCl có màng ngăn: H₂ + NaOH | Cl₂');
            var bx = 140, bw = 260, bh = 176, by = TABLE - bh;
            beaker(bx, by, bw, bh, 0.82, 'rgba(186,230,253,.92)', 'rgba(56,189,248,.85)', 0);
            /* màng ngăn giữa */
            ctx.save();
            ctx.fillStyle = 'rgba(254,243,199,.9)'; ctx.fillRect(bx + bw / 2 - 7, by + 8, 14, bh - 16);
            ctx.strokeStyle = '#d97706'; ctx.lineWidth = 2; ctx.strokeRect(bx + bw / 2 - 7, by + 8, 14, bh - 16);
            for (var i = 0; i < 9; i++) { ctx.fillStyle = '#d97706'; ctx.beginPath(); ctx.arc(bx + bw / 2, by + 26 + i * 17, 2.4, 0, 7); ctx.fill(); }
            ctx.restore();
            [[bx + 56, 'Cathode (−): H₂', '#475569'], [bx + bw - 56, 'Anode (+): Cl₂', '#334155']].forEach(function (e, idx) {
                ctx.fillStyle = e[2]; ctx.fillRect(e[0] - 10, by - 54, 20, bh + 20);
                ctx.strokeStyle = '#1e293b'; ctx.lineWidth = 2; ctx.strokeRect(e[0] - 10, by - 54, 20, bh + 20);
                bubbleField(e[0] - 20, by + 24, 40, bh - 40, Math.round(8 + R * 20));
                label(e[1], e[0], by - 88, e[0], by - 50, 'center');
            });
            ctx.fillStyle = 'rgba(190,242,100,' + (0.25 + R * 0.55) + ')';
            ctx.fillRect(bx + bw / 2 + 10, by + 22, bw / 2 - 18, 44);
            txt('Cl₂ vàng lục', bx + bw * 0.76, by + 44, 12, '#4d7c0f');
            txt('NaOH', bx + bw * 0.24, by + 44, 12.5, '#1d4ed8');
            batteryPack(512, TABLE - 40, 'DC');
            wire([[bx + 56, by - 54], [bx + 56, 62], [488, 62], [488, TABLE - 70]], '#dc2626', true);
            wire([[bx + bw - 56, by - 54], [bx + bw - 56, 80], [536, 80], [536, TABLE - 70]], '#1e293b', true);
            label('Màng ngăn', bx + bw / 2, 40, bx + bw / 2, by + 30, 'center');
            label('Dung dịch NaCl bão hòa', 150, TABLE - 60, bx + 40, TABLE - 40, 'right');
            label('Nguồn điện một chiều', 512, TABLE - 104, 512, TABLE - 72, 'center');
        }
        function sceneThermite() {
            caption('Nhiệt nhôm: Al + Fe₂O₃ cháy sáng, Fe nóng chảy (chỉ mô phỏng)');
            shadow(310, 300);
            ctx.fillStyle = '#fef3c7'; ctx.beginPath(); ctx.ellipse(310, TABLE - 8, 190, 22, 0, 0, 7); ctx.fill();
            txt('cát khô', 470, TABLE - 14, 11.5, '#92400e');
            /* chén sứ */
            ctx.save();
            ctx.beginPath();
            ctx.moveTo(238, TABLE - 128); ctx.lineTo(262, TABLE - 34);
            ctx.quadraticCurveTo(310, TABLE - 18, 358, TABLE - 34); ctx.lineTo(382, TABLE - 128); ctx.closePath();
            ctx.fillStyle = '#f8fafc'; ctx.fill(); glassStroke(); ctx.clip();
            ctx.fillStyle = mix('#b45309', '#f97316', R); ctx.fillRect(238, TABLE - 104, 144, 90);
            bubbleField(258, TABLE - 100, 104, 70, Math.round(6 + R * 22));
            ctx.restore();
            line(238, TABLE - 128, 382, TABLE - 128, GLASS, 3);
            /* tia lửa + quầng sáng */
            var glow = ctx.createRadialGradient(310, TABLE - 150, 4, 310, TABLE - 150, 130);
            glow.addColorStop(0, 'rgba(254,240,138,' + (0.35 + R * 0.55) + ')'); glow.addColorStop(1, 'rgba(254,240,138,0)');
            ctx.fillStyle = glow; ctx.beginPath(); ctx.arc(310, TABLE - 150, 130, 0, 7); ctx.fill();
            for (var i = 0; i < 26; i++) {
                var prog = (rnd(i * 7) + t * (0.5 + R)) % 1;
                var ang = -Math.PI / 2 + (rnd(i * 3) - 0.5) * 1.7;
                var dist = prog * (70 + R * 90);
                ctx.fillStyle = 'rgba(249,115,22,' + (1 - prog) + ')';
                ctx.beginPath(); ctx.arc(310 + Math.cos(ang) * dist, TABLE - 128 + Math.sin(ang) * dist + prog * prog * 60, 3 - prog * 1.6, 0, 7); ctx.fill();
            }
            line(310, TABLE - 128, 310, TABLE - 196, '#94a3b8', 3.4);
            ctx.fillStyle = '#fde047'; ctx.beginPath(); ctx.arc(310, TABLE - 200, 7 + Math.sin(t * 14) * 2, 0, 7); ctx.fill();
            label('Chén sứ: bột Al + Fe₂O₃', 310, 52, 310, TABLE - 116, 'center');
            label('Dây Mg mồi lửa', 420, TABLE - 220, 318, TABLE - 198);
            label('Sắt nóng chảy', 452, TABLE - 92, 372, TABLE - 66);
            label('Chậu cát khô an toàn', 150, TABLE - 52, 196, TABLE - 20, 'right');
        }
        function sceneProtectZn() {
            var zn = vAmt('zn');
            caption(zn > 0.5 ? 'Đinh quấn Zn: kẽm bị ăn mòn thay, sắt được bảo vệ'
                             : 'Đinh sắt trần: vùng xanh Fe²⁺, sắt đang bị ăn mòn');
            var cx = 310;
            shadow(cx, 340);
            ctx.save();
            ctx.beginPath(); ctx.ellipse(cx, TABLE - 62, 176, 84, 0, 0, 7); ctx.clip();
            ctx.fillStyle = 'rgba(254,249,195,.85)'; ctx.fillRect(cx - 176, TABLE - 146, 352, 168);
            /* vùng xanh Fe2+ mờ dần khi quấn Zn; vùng hồng nhẹ xuất hiện */
            ctx.fillStyle = 'rgba(37,99,235,' + ((0.2 + R * 0.65) * (1 - zn)) + ')';
            ctx.beginPath(); ctx.ellipse(cx, TABLE - 62, 44 + R * 58, 24 + R * 32, 0, 0, 7); ctx.fill();
            ctx.fillStyle = 'rgba(236,72,153,' + ((0.15 + R * 0.4) * zn) + ')';
            ctx.beginPath(); ctx.ellipse(cx + 52, TABLE - 62, 58, 30, 0, 0, 7); ctx.fill();
            ctx.restore();
            ctx.beginPath(); ctx.ellipse(cx, TABLE - 62, 176, 84, 0, 0, 7); glassStroke();
            ctx.save(); ctx.translate(cx, TABLE - 66); ctx.rotate(-0.1);
            ctx.fillStyle = '#64748b'; ctx.fillRect(-96, -7, 192, 14);
            ctx.beginPath(); ctx.arc(-102, 0, 14, 0, 7); ctx.fill();
            ctx.beginPath(); ctx.moveTo(96, -7); ctx.lineTo(122, 0); ctx.lineTo(96, 7); ctx.closePath(); ctx.fill();
            if (zn > 0.02) {
                ctx.save(); ctx.globalAlpha = zn; ctx.fillStyle = '#cbd5e1';
                for (var k = 0; k < 6; k++) ctx.fillRect(-66 + k * 24, -12, 15, 24);
                ctx.restore();
            }
            ctx.restore();
            txt(zn > 0.5 ? 'đinh quấn Zn: được bảo vệ' : 'đinh sắt trần: bị ăn mòn',
                cx, TABLE - 176, 14, zn > 0.5 ? '#166534' : '#b91c1c');
            label('Đĩa agar + NaCl + chỉ thị', cx, 62, cx, TABLE - 140, 'center');
            if (zn > 0.5) label('Lá kẽm anode hi sinh', cx, TABLE - 208, cx, TABLE - 76, 'center');
            else label('Vùng xanh Fe²⁺: sắt bị ăn mòn', cx, TABLE - 208, cx, TABLE - 70, 'center');
        }
        function sceneLorentz() {
            caption('Lực Lorentz: electron bay tròn trong từ trường đều');
            /* vùng từ trường: dấu x */
            ctx.save();
            ctx.fillStyle = 'rgba(219,234,254,.65)'; ctx.fillRect(120, 66, 380, 248);
            ctx.strokeStyle = '#93c5fd'; ctx.lineWidth = 2; ctx.strokeRect(120, 66, 380, 248);
            ctx.fillStyle = '#2563eb'; ctx.font = 'bold 15px system-ui'; ctx.textAlign = 'center';
            for (var gx = 150; gx < 500; gx += 44) for (var gy = 92; gy < 310; gy += 44) ctx.fillText('×', gx, gy);
            ctx.restore();
            txt('B hướng vào trong mặt phẳng', 310, 88, 12.5, '#1d4ed8');
            var rad = 118 - R * 62, cx = 310, cy = 196;
            ctx.save(); ctx.strokeStyle = '#dc2626'; ctx.lineWidth = 3; ctx.setLineDash([7, 6]);
            ctx.beginPath(); ctx.arc(cx, cy, rad, 0, 7); ctx.stroke(); ctx.restore();
            var ang = t * (1.6 + R * 1.8);
            var ex = cx + Math.cos(ang) * rad, ey = cy + Math.sin(ang) * rad;
            arrow(cx, cy, ex, ey, '#64748b', 2.2);
            txt('R', (cx + ex) / 2, (cy + ey) / 2 - 10, 13, '#475569');
            arrow(ex, ey, ex - Math.sin(ang) * 44, ey + Math.cos(ang) * 44, '#16a34a', 3.6);
            txt('v', ex - Math.sin(ang) * 56, ey + Math.cos(ang) * 56, 13, '#166534');
            arrow(ex, ey, cx + Math.cos(ang) * (rad - 42), cy + Math.sin(ang) * (rad - 42), '#f97316', 3.6);
            txt('f Lorentz', ex + 40, ey - 26, 12, '#c2410c');
            ctx.fillStyle = '#2563eb'; ctx.beginPath(); ctx.arc(ex, ey, 9, 0, 7); ctx.fill();
            txt('e⁻', ex, ey - 18, 12, '#2563eb');
            label('Vùng từ trường đều B', 310, 44, 310, 70, 'center');
            label('Quỹ đạo tròn của electron', 512, 150, cx + rad, cy - 30);
            label('Nam châm điện tạo B', 140, TABLE - 24, 160, 300, 'right');
        }
        function sceneRefractiveIndex() {
            caption('Khúc xạ vào nước: tia gãy về phía pháp tuyến');
            var bx = 150, bw = 320, bh = 190, by = TABLE - bh;
            beaker(bx, by, bw, bh, 0.78, 'rgba(186,230,253,.92)', 'rgba(37,99,235,.8)', 0);
            var surfY = by + bh * 0.22, hitX = 310;
            line(hitX, 66, hitX, TABLE - 16, '#94a3b8', 2, [6, 5]);
            txt('pháp tuyến', hitX + 52, 82, 11.5, '#64748b');
            var iAng = (18 + R * 52) * Math.PI / 180;
            var rAng = Math.asin(Math.sin(iAng) / 1.33);
            var sx = hitX - Math.sin(iAng) * 190, sy = surfY - Math.cos(iAng) * 190;
            lightBox(sx - 8, sy - 8, '#dc2626');
            rayLine(sx + 22, sy + 16, hitX, surfY, '#dc2626');
            rayLine(hitX, surfY, hitX + Math.sin(rAng) * 150, surfY + Math.cos(rAng) * 150, '#f97316');
            ctx.save(); ctx.strokeStyle = '#dc2626'; ctx.lineWidth = 2.4;
            ctx.beginPath(); ctx.arc(hitX, surfY, 52, -Math.PI / 2, -Math.PI / 2 - iAng, true); ctx.stroke();
            ctx.strokeStyle = '#f97316';
            ctx.beginPath(); ctx.arc(hitX, surfY, 64, Math.PI / 2 - rAng, Math.PI / 2); ctx.stroke();
            ctx.restore();
            txt('i', hitX - 42, surfY - 46, 14, '#dc2626');
            txt('r', hitX + 30, surfY + 62, 14, '#c2410c');
            label('Nguồn laser', sx, sy - 44, sx, sy - 20, 'center');
            label('Bể nước trong suốt', 520, TABLE - 120, bx + bw - 30, TABLE - 70);
            label('Mặt phân cách không khí – nước', 310, 40, hitX + 90, surfY, 'center');
        }
        function sceneLiquidPressure() {
            caption('Áp suất chất lỏng tăng theo độ sâu: p = p₀ + ρgh');
            var bx = 110, bw = 210, bh = 240, by = TABLE - bh;
            beaker(bx, by, bw, bh, 0.9, 'rgba(186,230,253,.92)', 'rgba(37,99,235,.85)', 0);
            var depthY = by + 34 + R * (bh - 70);
            /* đầu dò màng */
            ctx.save();
            ctx.beginPath(); ctx.arc(215, depthY, 24, 0, 7);
            ctx.fillStyle = '#fef3c7'; ctx.fill(); ctx.strokeStyle = '#b45309'; ctx.lineWidth = 3; ctx.stroke();
            ctx.beginPath(); ctx.arc(215, depthY, 15 - R * 5, 0, 7);
            ctx.fillStyle = 'rgba(249,115,22,.75)'; ctx.fill();
            ctx.restore();
            arrow(120, depthY, 184, depthY, '#dc2626', 3.4);
            arrow(310, depthY, 246, depthY, '#dc2626', 3.4);
            ruler(352, by + 20, bh - 30, true);
            arrow(338, by + 24, 338, depthY, '#2563eb', 3);
            txt('h', 324, (by + depthY) / 2, 14, '#2563eb');
            /* ống chữ U */
            gasTube([[238, depthY], [420, depthY - 60], [420, TABLE - 120]], 0.12);
            ctx.save();
            ctx.strokeStyle = GLASS; ctx.lineWidth = 9;
            ctx.beginPath(); ctx.moveTo(420, TABLE - 196); ctx.lineTo(420, TABLE - 44);
            ctx.quadraticCurveTo(420, TABLE - 22, 446, TABLE - 22);
            ctx.lineTo(472, TABLE - 22); ctx.quadraticCurveTo(498, TABLE - 22, 498, TABLE - 44);
            ctx.lineTo(498, TABLE - 196); ctx.stroke();
            ctx.strokeStyle = '#dc2626'; ctx.lineWidth = 6;
            var diff = 8 + R * 56;
            ctx.beginPath(); ctx.moveTo(420, TABLE - 60 - diff / 2); ctx.lineTo(420, TABLE - 26);
            ctx.quadraticCurveTo(420, TABLE - 22, 446, TABLE - 22);
            ctx.lineTo(472, TABLE - 22); ctx.quadraticCurveTo(498, TABLE - 22, 498, TABLE - 26);
            ctx.lineTo(498, TABLE - 60 + diff / 2); ctx.stroke();
            ctx.restore();
            label('Bình nước cao', 215, 52, 215, by + 30, 'center');
            label('Đầu dò màng cao su', 120, depthY - 52, 196, depthY - 16, 'right');
            label('Thước đo độ sâu', 400, by + 40, 356, by + 90);
            label('Ống chữ U nước màu', 459, TABLE - 232, 459, TABLE - 196, 'center');
        }
        function sceneArchimedes() {
            caption('Lực đẩy Archimedes: lực kế chỉ giảm khi nhúng vật vào nước');
            stand(120, 52);
            clampArm(120, 84, 250);
            /* lực kế */
            ctx.save();
            ctx.fillStyle = '#fef3c7'; ctx.strokeStyle = '#b45309'; ctx.lineWidth = 2.4;
            ctx.beginPath();
            if (ctx.roundRect) ctx.roundRect(228, 84, 44, 96, 9); else ctx.rect(228, 84, 44, 96);
            ctx.fill(); ctx.stroke();
            for (var i = 0; i < 6; i++) line(234, 100 + i * 13, 246, 100 + i * 13, '#92400e', 1.8);
            line(250, 92, 250, 128 + R * 34, '#dc2626', 3.4);
            ctx.restore();
            txt('lực kế', 250, 196, 11.5, '#92400e');
            var dip = R * 58;
            line(250, 180, 250, 214 + dip * 0.4, '#475569', 3);
            beaker(356, TABLE - 150, 190, 150, 0.72, 'rgba(186,230,253,.92)', 'rgba(37,99,235,.85)', 0);
            /* vật nhúng một phần trong cốc bên phải, dây nối ngang minh họa */
            var objY = TABLE - 150 + 44 + dip * 0.55;
            massBlock(451, objY, 72, 56, 'vật', '#94a3b8');
            arrow(451, objY + 72, 451, objY + 30, '#16a34a', 4.4);
            txt('F đẩy', 492, objY + 54, 12.5, '#166534');
            arrow(408, objY + 10, 408, objY + 52, '#dc2626', 3.6);
            txt('P', 394, objY + 34, 13, '#dc2626');
            /* nước tràn */
            ctx.save(); ctx.strokeStyle = 'rgba(56,189,248,.9)'; ctx.lineWidth = 4;
            ctx.beginPath(); ctx.moveTo(546, TABLE - 108); ctx.quadraticCurveTo(572, TABLE - 96, 572, TABLE - 52); ctx.stroke(); ctx.restore();
            beaker(540, TABLE - 52, 70, 52, 0.3 + R * 0.5, 'rgba(186,230,253,.92)', 'rgba(56,189,248,.88)', 0);
            label('Giá đỡ + kẹp', 120, 36, 190, 84, 'center');
            label('Lực kế đo trọng lượng biểu kiến', 250, 52, 250, 84, 'center');
            label('Cốc nước', 451, TABLE - 186, 451, TABLE - 118, 'center');
            label('Cốc hứng nước tràn', 575, TABLE - 88, 575, TABLE - 52, 'center');
        }
        function sceneNemXien() {
            caption('Ném xiên: L = v₀²sin2α/g, xa nhất khi α = 45°');
            var ang = (15 + R * 60) * Math.PI / 180;
            var px0 = 118, py0 = TABLE - 36;
            /* giá đỡ + súng lò xo nghiêng theo góc ném */
            shadow(px0, 130);
            ctx.fillStyle = '#475569'; ctx.fillRect(px0 - 52, TABLE - 10, 116, 10);
            line(px0 - 34, TABLE - 10, px0, py0, '#475569', 7);
            line(px0 + 40, TABLE - 10, px0, py0, '#475569', 7);
            ctx.save(); ctx.translate(px0, py0); ctx.rotate(-ang);
            var bg2 = ctx.createLinearGradient(0, -13, 0, 13);
            bg2.addColorStop(0, '#93c5fd'); bg2.addColorStop(1, '#2563eb');
            ctx.fillStyle = bg2; ctx.strokeStyle = '#1e3a8a'; ctx.lineWidth = 2.4;
            ctx.beginPath();
            if (ctx.roundRect) ctx.roundRect(-16, -13, 88, 26, 8); else ctx.rect(-16, -13, 88, 26);
            ctx.fill(); ctx.stroke();
            ctx.strokeStyle = '#fde047'; ctx.lineWidth = 3; ctx.beginPath();
            for (var ci = 0; ci < 7; ci++) ctx.lineTo(-6 + ci * 9, ci % 2 ? 7 : -7);
            ctx.stroke();
            ctx.fillStyle = '#1e293b'; ctx.fillRect(64, -15, 10, 30);
            ctx.restore();
            /* vòng chia độ góc ném */
            ctx.save(); ctx.strokeStyle = '#b45309'; ctx.lineWidth = 2.4;
            ctx.beginPath(); ctx.arc(px0, py0, 80, -ang, 0); ctx.stroke();
            for (var ti = 0; ti <= 6; ti++) {
                var ta = ang * ti / 6;
                line(px0 + Math.cos(ta) * 73, py0 - Math.sin(ta) * 73, px0 + Math.cos(ta) * 87, py0 - Math.sin(ta) * 87, '#b45309', 2);
            }
            ctx.restore();
            line(px0, py0, px0 + 74, py0, '#94a3b8', 1.8, [5, 4]);
            txt('α = ' + Math.round(15 + R * 60) + '°', px0 + 132, py0 - 16, 14, '#b45309');
            /* quỹ đạo parabol tới giấy than */
            var mx = px0 + Math.cos(ang) * 76, my = py0 - Math.sin(ang) * 76;
            var Lpx = 110 + Math.sin(2 * ang) * 258, Hpx = 26 + Math.pow(Math.sin(ang), 2) * 168;
            var lx = mx + Lpx, gy = TABLE - 13;
            function traj(k) { return [mx + Lpx * k, (1 - k) * my + k * gy - 4 * Hpx * k * (1 - k)]; }
            ctx.save(); ctx.strokeStyle = 'rgba(37,99,235,.55)'; ctx.lineWidth = 2.6; ctx.setLineDash([7, 6]);
            ctx.beginPath();
            for (var i = 0; i <= 44; i++) { var pp = traj(i / 44); i ? ctx.lineTo(pp[0], pp[1]) : ctx.moveTo(pp[0], pp[1]); }
            ctx.stroke(); ctx.restore();
            var prog = Math.min(1, (t * 0.5) % 1.25), bp = traj(prog);
            var grd = ctx.createRadialGradient(bp[0] - 4, bp[1] - 5, 2, bp[0], bp[1], 14);
            grd.addColorStop(0, '#fecaca'); grd.addColorStop(1, '#dc2626');
            ctx.fillStyle = grd; ctx.beginPath(); ctx.arc(bp[0], bp[1], 13, 0, 7); ctx.fill();
            ctx.strokeStyle = '#7f1d1d'; ctx.lineWidth = 2; ctx.stroke();
            arrow(mx, my, mx + Math.cos(ang) * 56, my - Math.sin(ang) * 56, '#dc2626', 3.4);
            txt('v₀', mx + Math.cos(ang) * 68, my - Math.sin(ang) * 68 - 8, 15, '#dc2626');
            ctx.fillStyle = '#f8fafc'; ctx.strokeStyle = '#64748b'; ctx.lineWidth = 2;
            ctx.fillRect(lx - 52, TABLE - 8, 104, 8); ctx.strokeRect(lx - 52, TABLE - 8, 104, 8);
            ctx.fillStyle = '#1e293b'; ctx.beginPath(); ctx.arc(lx, TABLE - 5, 4.4, 0, 7); ctx.fill();
            arrow(mx, TABLE + 24, lx, TABLE + 24, '#16a34a', 3);
            txt('tầm xa L', (mx + lx) / 2, TABLE + 34, 12.5, '#166534');
            label('Súng lò xo bắn bi', px0, py0 - 70, px0 - 6, py0 - 8, 'center');
            label('Vòng chia độ góc α', px0 + 80, py0 - 96, px0 + Math.cos(ang * 0.22) * 80, py0 - Math.sin(ang * 0.22) * 80, 'center');
            label('Viên bi thép', bp[0], bp[1] - 46, bp[0], bp[1] - 15, 'center');
            label('Giấy than hứng điểm rơi', lx, TABLE - 52, lx, TABLE - 10, 'center');
            label('Thước dây đo tầm xa', (mx + lx) / 2, TABLE - 30, (mx + lx) / 2, TABLE + 22, 'center');
        }
        function tubeRack(x1, x2) {
            shadow((x1 + x2) / 2, x2 - x1 + 60);
            ctx.fillStyle = '#a16207';
            ctx.fillRect(x1, TABLE - 92, x2 - x1, 12); ctx.fillRect(x1, TABLE - 14, x2 - x1, 12);
            ctx.fillRect(x1 + 4, TABLE - 92, 10, 92); ctx.fillRect(x2 - 14, TABLE - 92, 10, 92);
        }
        function sceneEthanolNa() {
            caption('Ethanol + Na: bọt khí H₂, Na tan dần (êm hơn với nước)');
            tubeRack(150, 420);
            testTube(285, TABLE - 238, 58, 192, 0.6, 'rgba(224,242,254,.85)', 'rgba(186,230,253,.8)', Math.round(6 + R * 20));
            solidChunks(285, TABLE - 52, 2, '#cbd5e1', R * 0.8);
            txt('C₂H₅OH + Na', 285, TABLE - 262, 13.5, '#92400e');
            /* que đóm cháy ở miệng ống: H2 nổ nhỏ */
            line(404, 80, 304, TABLE - 248, '#b45309', 5);
            var fl = 12 + Math.sin(t * 13) * 3;
            ctx.fillStyle = 'rgba(249,115,22,.9)'; ctx.beginPath(); ctx.arc(298, TABLE - 250, fl, 0, 7); ctx.fill();
            ctx.fillStyle = 'rgba(96,165,250,.9)'; ctx.beginPath(); ctx.arc(298, TABLE - 248, fl * 0.5, 0, 7); ctx.fill();
            /* chai ethanol tuyệt đối bên trái */
            shadow(104, 84);
            ctx.fillStyle = 'rgba(186,230,253,.55)'; ctx.strokeStyle = GLASS; ctx.lineWidth = 2.6;
            ctx.beginPath();
            if (ctx.roundRect) ctx.roundRect(68, TABLE - 128, 72, 128, 10); else ctx.rect(68, TABLE - 128, 72, 128);
            ctx.fill(); ctx.stroke();
            ctx.fillRect(92, TABLE - 158, 24, 32); ctx.strokeRect(92, TABLE - 158, 24, 32);
            ctx.fillStyle = '#dc2626'; ctx.fillRect(90, TABLE - 170, 28, 13);
            ctx.fillStyle = '#fff'; ctx.fillRect(76, TABLE - 104, 56, 52);
            ctx.strokeStyle = '#94a3b8'; ctx.lineWidth = 1.6; ctx.strokeRect(76, TABLE - 104, 56, 52);
            txt('ethanol', 104, TABLE - 88, 11.5, '#1e3a8a');
            txt('C₂H₅OH', 104, TABLE - 70, 12, '#1e3a8a');
            /* kẹp gắp giữ mẩu Na dự phòng bên phải */
            line(478, 120, 528, 196, '#475569', 5); line(506, 112, 528, 196, '#475569', 5);
            ctx.fillStyle = '#cbd5e1'; ctx.strokeStyle = '#64748b'; ctx.lineWidth = 2;
            ctx.beginPath();
            if (ctx.roundRect) ctx.roundRect(512, 192, 32, 26, 6); else ctx.rect(512, 192, 32, 26);
            ctx.fill(); ctx.stroke();
            txt('Na', 528, 206, 12, '#334155');
            label('Ống nghiệm khô: ethanol + Na', 285, 52, 285, TABLE - 160, 'center');
            label('Mẩu Na nhỏ đang tan', 360, TABLE - 70, 292, TABLE - 58);
            label('Que đóm đang cháy', 462, 72, 400, 84);
            label('Bình ethanol tuyệt đối', 104, TABLE - 196, 104, TABLE - 150, 'center');
            label('Kẹp gắp', 500, 84, 492, 128, 'center');
        }
        function sceneGlycerolCuOH2() {
            caption('Glycerol + Cu(OH)₂: phức xanh lam đậm');
            tubeRack(108, 512);
            testTube(202, TABLE - 232, 56, 186, 0.58, 'rgba(186,230,253,.92)', 'rgba(125,211,252,.9)', 0);
            precipitate(202, TABLE - 50, 46, 0.85, 'rgba(96,165,250,.95)');
            txt('đối chứng', 202, TABLE - 256, 13, '#0369a1');
            txt('Cu(OH)₂ kết tủa', 202, TABLE - 122, 12, '#1d4ed8');
            testTube(418, TABLE - 232, 56, 186, 0.58, mix('#93c5fd', '#1d4ed8', R), mix('#3b82f6', '#172554', R), Math.round(2 + R * 6));
            txt('xanh lam trong suốt', 418, TABLE - 122, 12, '#fff');
            dropper(418, 92, 'rgba(254,249,195,.95)', TABLE - 232);
            /* chai glycerol ở giữa */
            shadow(310, 76);
            ctx.fillStyle = 'rgba(254,249,195,.6)'; ctx.strokeStyle = GLASS; ctx.lineWidth = 2.6;
            ctx.beginPath();
            if (ctx.roundRect) ctx.roundRect(278, TABLE - 104, 64, 104, 10); else ctx.rect(278, TABLE - 104, 64, 104);
            ctx.fill(); ctx.stroke();
            ctx.fillRect(298, TABLE - 130, 24, 28); ctx.strokeRect(298, TABLE - 130, 24, 28);
            ctx.fillStyle = '#fff'; ctx.fillRect(282, TABLE - 82, 56, 40);
            ctx.strokeStyle = '#94a3b8'; ctx.lineWidth = 1.6; ctx.strokeRect(282, TABLE - 82, 56, 40);
            txt('glycerol', 310, TABLE - 62, 10.5, '#92400e');
            label('Ống đối chứng Cu(OH)₂', 202, 52, 202, TABLE - 170, 'center');
            label('Ống + glycerol: phức xanh lam đậm', 418, 52, 418, TABLE - 160, 'center');
            label('Ống nhỏ giọt glycerol', 504, 92, 430, 92);
            label('Bình glycerol', 310, TABLE - 156, 310, TABLE - 116, 'center');
            label('Giá ống nghiệm', 128, TABLE - 118, 150, TABLE - 90);
        }
        function sceneIodineSublimation() {
            caption('Thăng hoa iodine: rắn → hơi tím → tinh thể trên kính lạnh');
            alcoholLamp(300, TABLE + 34, 0.35 + R * 0.5);
            tripod(300, TABLE - 66);
            beaker(188, TABLE - 196, 224, 130, 0, 'rgba(224,242,254,.4)', 'rgba(186,230,253,.4)', 0);
            solidChunks(300, TABLE - 72, 5, '#312e81', R * 0.45);
            /* hơi iodine tím bốc lên */
            ctx.save();
            for (var i = 0; i < 16; i++) {
                var prog = (rnd(i * 7) + t * 0.22) % 1;
                ctx.fillStyle = 'rgba(126,34,206,' + (0.1 + R * 0.34) * (1 - prog * 0.55) + ')';
                ctx.beginPath();
                ctx.arc(300 + (rnd(i * 3) - 0.5) * 150 + Math.sin(t * 2 + i) * 8, TABLE - 84 - prog * 96, 13 + prog * 22, 0, 7);
                ctx.fill();
            }
            ctx.restore();
            txt('hơi I₂ tím', 300, TABLE - 138, 14, '#6b21a8');
            /* mặt kính đồng hồ + nước đá trên miệng cốc */
            ctx.save();
            ctx.fillStyle = 'rgba(224,242,254,.75)'; ctx.strokeStyle = GLASS; ctx.lineWidth = 2.6;
            ctx.beginPath(); ctx.ellipse(300, TABLE - 198, 118, 20, 0, Math.PI, 0); ctx.closePath(); ctx.fill(); ctx.stroke();
            for (var c = 0; c < 5; c++) {
                var cx = 238 + c * 32, cy = TABLE - 222 - (c % 2) * 8;
                ctx.fillStyle = 'rgba(186,230,253,.95)'; ctx.strokeStyle = '#0284c7'; ctx.lineWidth = 1.8;
                ctx.beginPath();
                if (ctx.roundRect) ctx.roundRect(cx - 13, cy - 11, 26, 22, 6); else ctx.rect(cx - 13, cy - 11, 26, 22);
                ctx.fill(); ctx.stroke();
            }
            /* tinh thể ngưng tụ mặt dưới kính */
            for (var k = 0; k < 26; k++) {
                ctx.fillStyle = 'rgba(49,46,129,.95)';
                ctx.beginPath();
                ctx.arc(216 + rnd(k * 3) * 168, TABLE - 196 + rnd(k * 7) * 7, 1.8 + rnd(k) * 2.2, 0, 7);
                ctx.fill();
            }
            ctx.restore();
            label('Tinh thể iodine', 150, TABLE - 60, 268, TABLE - 76, 'right');
            label('Hơi iodine tím', 452, TABLE - 150, 368, TABLE - 140);
            label('Mặt kính đồng hồ chứa nước đá', 300, 52, 300, TABLE - 214, 'center');
            label('Cốc thủy tinh', 140, TABLE - 170, 196, TABLE - 150, 'right');
            label('Đèn cồn đun nhẹ', 452, TABLE - 26, 336, TABLE + 6);
        }
        function sceneBenzeneBr2() {
            caption('Benzene giữ màu Br₂, alkene mất màu');
            tubeRack(108, 512);
            testTube(202, TABLE - 232, 56, 186, 0.58, 'rgba(253,186,116,.95)', 'rgba(234,88,12,.92)', 0);
            ctx.fillStyle = 'rgba(194,65,12,.85)';
            ctx.fillRect(178, TABLE - 232 + 186 * 0.42, 48, 16);
            txt('benzene', 202, TABLE - 256, 13.5, '#9a3412');
            txt('màu cam còn nguyên', 202, TABLE - 122, 12, '#fff');
            testTube(418, TABLE - 232, 56, 186, 0.58, mix('#fdba74', '#e0f2fe', R), mix('#ea580c', '#bae6fd', R), Math.round(2 + R * 6));
            txt('hex-1-ene (alkene)', 418, TABLE - 256, 13.5, '#0369a1');
            txt('mất màu cam', 418, TABLE - 122, 12.5, mix('#ffffff', '#0369a1', R));
            dropper(310, 98, 'rgba(234,88,12,.95)', TABLE - 190);
            label('Ống benzene + Br₂', 202, 52, 202, TABLE - 170, 'center');
            label('Ống hex-1-ene + Br₂', 418, 52, 418, TABLE - 170, 'center');
            label('Ống nhỏ giọt nước bromine', 452, 98, 322, 98);
            label('Giá ống nghiệm', 128, TABLE - 118, 150, TABLE - 90);
        }
        function sceneNewton2() {
            caption('Định luật II Newton: a = mg/(M + m), xe nhanh dần đều');
            track(46, 500, TABLE - 22);
            ruler(60, TABLE + 18, 420, false);
            var prog = (t * 0.42) % 1;
            var cx = 116 + 290 * prog * prog;
            cart(cx, TABLE - 22, '#fca5a5', 'xe M');
            arrow(cx - 20, TABLE - 96, cx + 44, TABLE - 96, '#dc2626', 4);
            txt('F kéo', cx + 12, TABLE - 114, 13, '#dc2626');
            txt('a', cx + 58, TABLE - 96, 15, '#dc2626');
            [232, 412].forEach(function (gx) { photogate(gx, TABLE - 22); });
            /* ròng rọc cuối máng + quả cân treo */
            var pulX = 516, pulY = TABLE - 94;
            line(cx + 46, TABLE - 44, pulX, pulY - 16, '#334155', 2.6);
            ctx.save();
            ctx.fillStyle = '#e2e8f0'; ctx.strokeStyle = '#334155'; ctx.lineWidth = 2.6;
            ctx.beginPath(); ctx.arc(pulX, pulY, 19, 0, 7); ctx.fill(); ctx.stroke();
            for (var sp = 0; sp < 4; sp++) {
                var sa = sp * Math.PI / 4 + t * 2;
                line(pulX - Math.cos(sa) * 16, pulY - Math.sin(sa) * 16, pulX + Math.cos(sa) * 16, pulY + Math.sin(sa) * 16, '#64748b', 2.2);
            }
            ctx.fillStyle = '#334155'; ctx.beginPath(); ctx.arc(pulX, pulY, 4, 0, 7); ctx.fill();
            ctx.restore();
            line(pulX, TABLE - 10, pulX, pulY + 19, '#475569', 6);
            var hangY = pulY + 30 + 42 * prog * prog;
            line(pulX + 17, pulY, pulX + 17, hangY, '#334155', 2.6);
            massBlock(pulX + 17, hangY, 58, 42, 'm treo', '#93c5fd');
            label('Xe lăn khối lượng M', cx, 92, cx - 34, TABLE - 56, 'center');
            label('Máng khí / đường ray', 120, TABLE - 150, 120, TABLE - 6, 'center');
            label('Cổng quang điện đo vận tốc', 412, TABLE - 150, 412, TABLE - 84, 'center');
            label('Ròng rọc đổi hướng lực', pulX, 84, pulX, pulY - 22, 'center');
            label('Quả cân treo tạo lực kéo', pulX + 17, TABLE - 196, pulX - 6, hangY + 8, 'center');
        }
        function scenePendulumEnergy() {
            caption('Bảo toàn cơ năng: mgh = ½mv²max');
            stand(138, 52);
            clampArm(138, 76, 330);
            var pivX = 330, pivY = 76, L = 210;
            var aMax = (10 + R * 50) * Math.PI / 180;
            var th = aMax * Math.cos(2 * Math.PI * t / 2.1);
            var bx = pivX + Math.sin(th) * L, by = pivY + Math.cos(th) * L;
            ctx.save(); ctx.strokeStyle = 'rgba(100,116,139,.45)'; ctx.lineWidth = 2; ctx.setLineDash([6, 6]);
            ctx.beginPath(); ctx.arc(pivX, pivY, L, Math.PI / 2 - aMax, Math.PI / 2 + aMax); ctx.stroke();
            ctx.restore();
            line(pivX, pivY, pivX, pivY + L, '#94a3b8', 1.8, [5, 5]);
            /* vòng chia độ tại điểm treo */
            ctx.save(); ctx.strokeStyle = '#b45309'; ctx.lineWidth = 2.2;
            ctx.beginPath(); ctx.arc(pivX, pivY, 56, Math.PI / 2 - aMax, Math.PI / 2 + aMax); ctx.stroke();
            ctx.restore();
            txt('α = ' + Math.round(10 + R * 50) + '°', pivX + 92, pivY + 40, 13.5, '#b45309');
            line(pivX, pivY, bx, by, '#334155', 2.6);
            var grd = ctx.createRadialGradient(bx - 6, by - 7, 3, bx, by, 22);
            grd.addColorStop(0, '#f8fafc'); grd.addColorStop(0.55, '#94a3b8'); grd.addColorStop(1, '#475569');
            ctx.fillStyle = grd; ctx.beginPath(); ctx.arc(bx, by, 21, 0, 7); ctx.fill();
            ctx.strokeStyle = '#334155'; ctx.lineWidth = 2.2; ctx.stroke();
            txt('m', bx, by, 13, '#fff');
            /* mốc độ cao h */
            var yRel = pivY + Math.cos(aMax) * L, yLow = pivY + L;
            line(pivX + Math.sin(aMax) * L, yRel, 528, yRel, '#16a34a', 1.8, [6, 5]);
            line(pivX, yLow, 528, yLow, '#16a34a', 1.8, [6, 5]);
            arrow(516, yRel, 516, yLow, '#16a34a', 3);
            arrow(516, yLow, 516, yRel, '#16a34a', 3);
            txt('h', 540, (yRel + yLow) / 2, 15, '#166534');
            /* cổng quang điện hai trụ ở điểm thấp nhất */
            ctx.fillStyle = '#334155';
            ctx.fillRect(pivX - 44, TABLE - 82, 7, 60); ctx.fillRect(pivX + 37, TABLE - 82, 7, 60);
            ctx.fillStyle = '#ef4444'; ctx.beginPath(); ctx.arc(pivX - 40, yLow, 3.6, 0, 7); ctx.fill();
            line(pivX - 37, yLow, pivX + 37, yLow, 'rgba(239,68,68,.75)', 2, [4, 3]);
            txt('v_max', pivX, TABLE - 8, 13, '#dc2626');
            label('Giá đỡ + kẹp', 138, 36, 230, 76, 'center');
            label('Vòng chia độ góc thả α', pivX + 92, 52, pivX + 30, pivY + 30, 'center');
            label('Sợi treo dài L', 238, 178, (pivX + bx) / 2, (pivY + by) / 2, 'right');
            label('Quả nặng m', bx, by + 48, bx, by + 23, 'center');
            label('Cổng quang điện ở điểm thấp nhất', 470, TABLE - 118, pivX - 40, TABLE - 78);
        }
        function sceneWaterInterference() {
            caption('Giao thoa sóng nước hai nguồn S₁, S₂');
            var tx = 66, ty = 88, tw = 488, th = 196;
            shadow(tx + tw / 2, tw);
            var wg = ctx.createLinearGradient(0, ty, 0, ty + th);
            wg.addColorStop(0, '#bae6fd'); wg.addColorStop(1, '#38bdf8');
            ctx.save();
            ctx.beginPath();
            if (ctx.roundRect) ctx.roundRect(tx, ty, tw, th, 14); else ctx.rect(tx, ty, tw, th);
            ctx.fillStyle = wg; ctx.fill(); ctx.clip();
            var s1 = [232, ty + th / 2], s2 = [388, ty + th / 2];
            var lam = 46 - R * 24;
            /* điểm cực đại: |d2-d1| là bội của lambda */
            for (var gx = tx + 12; gx < tx + tw - 8; gx += 13) {
                for (var gy = ty + 12; gy < ty + th - 8; gy += 13) {
                    var dd = Math.abs(Math.hypot(gx - s2[0], gy - s2[1]) - Math.hypot(gx - s1[0], gy - s1[1]));
                    var ph = dd / lam, frac = Math.abs(ph - Math.round(ph));
                    if (frac < 0.09) {
                        ctx.fillStyle = 'rgba(255,255,255,.85)';
                        ctx.beginPath(); ctx.arc(gx, gy, 3.1, 0, 7); ctx.fill();
                    }
                }
            }
            [s1, s2].forEach(function (sp) {
                for (var ri = 0; ri < 7; ri++) {
                    var rr = ((t * 34 + ri * lam) % (lam * 7));
                    ctx.strokeStyle = 'rgba(255,255,255,' + (0.75 * (1 - rr / (lam * 7))) + ')';
                    ctx.lineWidth = 2.2;
                    ctx.beginPath(); ctx.arc(sp[0], sp[1], rr, 0, 7); ctx.stroke();
                }
            });
            ctx.restore();
            ctx.strokeStyle = GLASS; ctx.lineWidth = 3;
            ctx.beginPath();
            if (ctx.roundRect) ctx.roundRect(tx, ty, tw, th, 14); else ctx.rect(tx, ty, tw, th);
            ctx.stroke();
            /* cần rung: thanh ngang + hai đầu rung chạm nước */
            line(232, 62, 388, 62, '#334155', 6);
            ctx.fillStyle = '#1e40af';
            ctx.beginPath();
            if (ctx.roundRect) ctx.roundRect(282, 44, 56, 30, 7); else ctx.rect(282, 44, 56, 30);
            ctx.fill();
            txt('rung', 310, 59, 11.5, '#fff');
            [s1, s2].forEach(function (sp, idx) {
                var bobY = Math.sin(t * (6 + R * 10) + idx * 0.0) * 3;
                line(sp[0], 62, sp[0], sp[1] + bobY, '#334155', 4);
                ctx.fillStyle = '#dc2626'; ctx.beginPath(); ctx.arc(sp[0], sp[1] + bobY, 7, 0, 7); ctx.fill();
                ctx.strokeStyle = '#7f1d1d'; ctx.lineWidth = 2; ctx.stroke();
            });
            txt('S₁', s1[0], s1[1] - 22, 14, '#991b1b');
            txt('S₂', s2[0], s2[1] - 22, 14, '#991b1b');
            /* đèn chiếu + máy phát tần số */
            ctx.fillStyle = '#f59e0b'; ctx.beginPath(); ctx.arc(96, 58, 13, 0, 7); ctx.fill();
            ctx.strokeStyle = '#92400e'; ctx.lineWidth = 2.2; ctx.stroke();
            txt('💡', 96, 59, 13, '#fff');
            ctx.save();
            ctx.fillStyle = '#1e293b';
            ctx.beginPath();
            if (ctx.roundRect) ctx.roundRect(424, TABLE - 40, 140, 38, 8); else ctx.rect(424, TABLE - 40, 140, 38);
            ctx.fill();
            txt('f = ' + Math.round(5 + R * 20) + ' Hz', 494, TABLE - 21, 13.5, '#7dd3fc');
            ctx.restore();
            wire([[338, 58], [560, 58], [560, TABLE - 40]], '#334155', false);
            ruler(76, TABLE - 22, 300, false);
            label('Khay nước trong suốt', 140, ty + 30, 110, ty + 60, 'center');
            label('Hai đầu rung S₁ và S₂', 310, ty + th - 26, s1[0], s1[1] + 10, 'center');
            label('Cần rung', 310, 30, 310, 46, 'center');
            label('Đèn chiếu sáng', 150, 52, 104, 54);
            label('Máy phát tần số', 494, TABLE - 58, 494, TABLE - 38, 'center');
        }
        function sceneGenerator() {
            caption('Máy phát điện xoay chiều: e = E₀sin(ωt), đèn nhấp nháy');
            var cx = 302, cy = 188;
            /* nam châm chữ U: cực N trên, S dưới, gông bên trái */
            shadow(cx, 300);
            ctx.fillStyle = '#64748b'; ctx.fillRect(138, 66, 34, 244);
            ctx.fillStyle = '#dc2626'; ctx.fillRect(138, 66, 300, 40);
            ctx.fillStyle = '#2563eb'; ctx.fillRect(138, 270, 300, 40);
            ctx.strokeStyle = '#1e293b'; ctx.lineWidth = 2.4;
            ctx.strokeRect(138, 66, 300, 40); ctx.strokeRect(138, 270, 300, 40); ctx.strokeRect(138, 66, 34, 244);
            txt('N', 392, 86, 19, '#fff'); txt('S', 392, 290, 19, '#fff');
            /* khung dây quay quanh trục ngang */
            var om = 2 * Math.PI * (0.35 + R * 1.15);
            var ca = Math.cos(om * t), sa = Math.sin(om * t);
            var hw = 16 + Math.abs(ca) * 104, hh = 76;
            line(196, cy, 548, cy, '#475569', 5);
            ctx.save(); ctx.strokeStyle = '#b45309'; ctx.lineWidth = 5; ctx.lineJoin = 'round';
            for (var turn = 0; turn < 3; turn++) {
                var inset = turn * 7;
                ctx.beginPath();
                ctx.moveTo(cx - hw + inset, cy - hh + inset);
                ctx.lineTo(cx + hw - inset, cy - hh + inset);
                ctx.lineTo(cx + hw - inset, cy + hh - inset);
                ctx.lineTo(cx - hw + inset, cy + hh - inset);
                ctx.closePath(); ctx.stroke();
            }
            ctx.restore();
            txt('N vòng', cx, cy - hh + 20, 12.5, '#92400e');
            /* vòng trượt + chổi quét trên trục */
            [452, 476].forEach(function (rx) {
                ctx.fillStyle = '#f59e0b'; ctx.strokeStyle = '#92400e'; ctx.lineWidth = 2.2;
                ctx.beginPath(); ctx.arc(rx, cy, 13, 0, 7); ctx.fill(); ctx.stroke();
                line(rx, cy - 30, rx, cy - 13, '#334155', 5);
            });
            /* tay quay */
            var crankA = om * t;
            ctx.save(); ctx.strokeStyle = '#334155'; ctx.lineWidth = 4;
            ctx.beginPath(); ctx.arc(536, cy, 30, 0, 7); ctx.stroke(); ctx.restore();
            line(536, cy, 536 + Math.cos(crankA) * 30, cy + Math.sin(crankA) * 30, '#334155', 5);
            ctx.fillStyle = '#dc2626'; ctx.beginPath();
            ctx.arc(536 + Math.cos(crankA) * 30, cy + Math.sin(crankA) * 30, 8, 0, 7); ctx.fill();
            /* bóng đèn + đồ thị e-t */
            var glow = Math.abs(sa) * (0.25 + R * 0.75);
            bulbLamp(528, 292, glow);
            wire([[452, cy - 30], [452, 250], [508, 278]], '#b45309', glow > 0.35);
            wire([[476, cy - 30], [476, 236], [548, 278]], '#334155', glow > 0.35);
            ctx.save(); ctx.strokeStyle = '#64748b'; ctx.lineWidth = 1.8;
            line(56, 326, 216, 326, '#64748b', 1.8); line(56, 308, 56, 344, '#64748b', 1.8);
            ctx.strokeStyle = '#dc2626'; ctx.lineWidth = 2.6; ctx.beginPath();
            for (var gi = 0; gi <= 48; gi++) {
                var gx2 = 56 + gi * 3.3, gy2 = 326 - Math.sin(gi / 48 * Math.PI * 4 + om * t) * (6 + R * 8);
                gi ? ctx.lineTo(gx2, gy2) : ctx.moveTo(gx2, gy2);
            }
            ctx.stroke(); ctx.restore();
            txt('e–t', 232, 326, 12.5, '#991b1b');
            label('Nam châm chữ U', 288, 46, 288, 68, 'center');
            label('Khung quay N vòng', cx, 128, cx, cy - hh + 6, 'center');
            label('Vòng trượt và chổi quét', 464, 128, 464, cy - 28, 'center');
            label('Tay quay', 536, 128, 536, cy - 32, 'center');
            label('Bóng đèn nhấp nháy', 528, TABLE - 8, 528, 316, 'center');
        }
        function sceneIsochoric() {
            caption('Đẳng tích: V không đổi, p/T = hằng số');
            beaker(150, TABLE - 148, 320, 148, 0.8, 'rgba(254,215,170,.92)', 'rgba(249,115,22,.75)', Math.round(5 + R * 16));
            steam(310, TABLE - 154, Math.round(3 + R * 8), 170);
            alcoholLamp(310, TABLE + 34, 0.4 + R * 0.55);
            var fx = 310, fy = TABLE - 116;
            roundFlask(fx, fy, 60, 52, 0, 'rgba(224,242,254,.3)', 'rgba(186,230,253,.3)', 0);
            /* phân tử khí trong bình kín: nóng hơn chạy nhanh hơn */
            ctx.save();
            ctx.beginPath(); ctx.arc(fx, fy, 56, 0, 7); ctx.clip();
            for (var i = 0; i < 20; i++) {
                var span = 96;
                var mx = fx - 48 + Math.abs(((rnd(i * 7) * 200 + t * (30 + R * 90) * (0.7 + rnd(i))) % (span * 2)) - span);
                var my = fy - 48 + Math.abs(((rnd(i * 13) * 200 + t * (26 + R * 80) * (0.7 + rnd(i * 3))) % (span * 2)) - span);
                ctx.fillStyle = '#dc2626'; ctx.beginPath(); ctx.arc(mx, my, 4.4, 0, 7); ctx.fill();
                ctx.fillStyle = 'rgba(255,255,255,.85)'; ctx.beginPath(); ctx.arc(mx - 1.4, my - 1.4, 1.5, 0, 7); ctx.fill();
            }
            ctx.restore();
            /* nắp kín + ống nối áp kế */
            ctx.fillStyle = '#334155'; ctx.fillRect(fx - 17, fy - 118, 34, 16);
            wire([[fx + 14, fy - 110], [470, fy - 110], [496, 150]], '#475569', false);
            meterDial(528, 138, 44, 0.22 + R * 0.66, 'atm', 'áp kế');
            thermometer(112, 92, TABLE - 58, 0.28 + R * 0.66);
            txt('V không đổi', 216, TABLE - 30, 13.5, '#1e3a8a');
            txt('T = ' + Math.round(300 + R * 150) + ' K', 112, 70, 13, '#b91c1c');
            label('Bình kín thể tích không đổi', fx, 52, fx, fy - 112, 'center');
            label('Áp kế đo áp suất khí', 528, 72, 528, 96, 'center');
            label('Nhiệt kế', 150, 92, 116, 120);
            label('Chậu nước nóng', 196, TABLE - 176, 216, TABLE - 104, 'center');
            label('Đèn cồn', 452, TABLE - 26, 344, TABLE + 8);
        }

        function sceneNylon66() {
            caption('Trùng ngưng bề mặt: kéo sợi nylon-6,6 liên tục');
            var bx = 112, bw = 238, by = TABLE - 154, bh = 154, iface = by + 74;
            shadow(bx + bw / 2, bw + 24);
            /* hai lớp dung dịch không trộn lẫn trong cốc */
            ctx.save();
            ctx.beginPath();
            ctx.moveTo(bx + 3, by); ctx.lineTo(bx + 10, by + bh - 3);
            ctx.lineTo(bx + bw - 10, by + bh - 3); ctx.lineTo(bx + bw - 3, by);
            ctx.closePath(); ctx.clip();
            ctx.fillStyle = liquidGrad(bx, iface, by + bh - iface, 'rgba(147,197,253,.95)', 'rgba(37,99,235,.88)');
            ctx.fillRect(bx, iface, bw, by + bh - iface);
            ctx.fillStyle = liquidGrad(bx, iface - 48, 48, 'rgba(254,249,195,.96)', 'rgba(253,224,71,.88)');
            ctx.fillRect(bx, iface - 48, bw, 48);
            /* monomer khuếch tán về mặt phân cách từ hai phía */
            for (var i = 0; i < 30; i++) {
                var prog = (rnd(i * 7) + t * (0.16 + R * 0.22)) % 1;
                var dx = bx + 18 + rnd(i * 13) * (bw - 36);
                ctx.fillStyle = i % 2 ? 'rgba(180,83,9,.85)' : 'rgba(30,64,175,.85)';
                ctx.beginPath();
                ctx.arc(dx, i % 2 ? iface - 46 + prog * 44 : by + bh - 8 - prog * (by + bh - iface - 12), 3, 0, 7);
                ctx.fill();
            }
            /* màng polymer trắng ở mặt phân cách, gợn sóng */
            ctx.fillStyle = 'rgba(255,255,255,' + (0.72 + R * 0.26) + ')';
            ctx.beginPath();
            ctx.moveTo(bx + 6, iface);
            for (var px = bx + 6; px <= bx + bw - 6; px += 10) ctx.lineTo(px, iface + Math.sin(t * 3 + px / 20) * 2.2);
            ctx.lineTo(bx + bw - 6, iface + 7); ctx.lineTo(bx + 6, iface + 7);
            ctx.closePath(); ctx.fill();
            ctx.restore();
            ctx.beginPath();
            ctx.moveTo(bx, by); ctx.lineTo(bx + 8, by + bh);
            ctx.quadraticCurveTo(bx + 9, by + bh + 2, bx + 16, by + bh + 2);
            ctx.lineTo(bx + bw - 16, by + bh + 2);
            ctx.quadraticCurveTo(bx + bw - 9, by + bh + 2, bx + bw - 8, by + bh);
            ctx.lineTo(bx + bw, by); glassStroke();
            line(bx - 3, by, bx + bw + 3, by, GLASS, 3);
            line(bx + 8, iface, bx + bw - 8, iface, 'rgba(146,64,14,.55)', 1.6, [6, 5]);
            /* ống cuốn sợi trên giá bên phải */
            var sx = 502, sy = 142;
            shadow(sx, 130);
            line(sx, sy + 26, sx, TABLE - 8, '#475569', 7);
            ctx.fillStyle = '#334155'; ctx.fillRect(sx - 46, TABLE - 10, 92, 10);
            ctx.fillStyle = '#f8fafc'; ctx.strokeStyle = '#94a3b8'; ctx.lineWidth = 2;
            ctx.beginPath();
            if (ctx.roundRect) ctx.roundRect(sx - 52, sy - 26, 104, 52, 12); else ctx.rect(sx - 52, sy - 26, 104, 52);
            ctx.fill(); ctx.stroke();
            ctx.save(); ctx.strokeStyle = 'rgba(100,116,139,.75)'; ctx.lineWidth = 2;
            var loops = Math.round(4 + R * 7);
            for (var lp = 0; lp < loops; lp++) {
                var ly = sy - 20 + lp * (40 / Math.max(1, loops - 1 || 1));
                ctx.beginPath(); ctx.ellipse(sx, ly, 50, 7, 0, 0, 7); ctx.stroke();
            }
            ctx.restore();
            ctx.fillStyle = '#b45309';
            ctx.beginPath(); ctx.ellipse(sx, sy - 28, 58, 10, 0, 0, 7); ctx.fill();
            ctx.beginPath(); ctx.ellipse(sx, sy + 28, 58, 10, 0, 0, 7); ctx.fill();
            /* sợi đang kéo: mặt phân cách -> kẹp gắp -> ống cuốn */
            var pullX = bx + bw / 2, gripX = 352, gripY = 104 + Math.sin(t * 2.1) * 5;
            var pts = [[pullX, iface], [292, 168], [gripX, gripY], [sx - 42, sy - 16]];
            ctx.save(); ctx.lineJoin = 'round'; ctx.lineCap = 'round';
            ctx.strokeStyle = 'rgba(71,85,105,.55)'; ctx.lineWidth = 5 + R * 3;
            ctx.beginPath(); ctx.moveTo(pts[0][0], pts[0][1]);
            ctx.quadraticCurveTo(pts[1][0], pts[1][1], pts[2][0], pts[2][1]);
            ctx.quadraticCurveTo(410, 92, pts[3][0], pts[3][1]); ctx.stroke();
            ctx.strokeStyle = '#ffffff'; ctx.lineWidth = 2.6 + R * 2;
            ctx.beginPath(); ctx.moveTo(pts[0][0], pts[0][1]);
            ctx.quadraticCurveTo(pts[1][0], pts[1][1], pts[2][0], pts[2][1]);
            ctx.quadraticCurveTo(410, 92, pts[3][0], pts[3][1]); ctx.stroke();
            /* hạt polymer chạy dọc sợi cho thấy sợi dài ra liên tục */
            for (var b = 0; b < 7; b++) {
                var bp = (b / 7 + t * 0.28) % 1, seg = bp < 0.62 ? 0 : 1, k = seg ? (bp - 0.62) / 0.38 : bp / 0.62;
                var ax = seg ? gripX : pullX, ay = seg ? gripY : iface;
                var cx = seg ? 410 : 292, cy = seg ? 92 : 168;
                var ex = seg ? pts[3][0] : gripX, ey = seg ? pts[3][1] : gripY;
                var qx = (1 - k) * (1 - k) * ax + 2 * (1 - k) * k * cx + k * k * ex;
                var qy = (1 - k) * (1 - k) * ay + 2 * (1 - k) * k * cy + k * k * ey;
                ctx.fillStyle = 'rgba(37,99,235,.9)';
                ctx.beginPath(); ctx.arc(qx, qy, 3.2, 0, 7); ctx.fill();
            }
            ctx.restore();
            /* kẹp gắp giữ sợi */
            line(458, 44, gripX + 2, gripY - 3, '#475569', 7);
            line(478, 68, gripX + 8, gripY + 7, '#64748b', 7);
            line(458, 44, gripX + 2, gripY - 3, '#cbd5e1', 2.4);
            ctx.fillStyle = '#334155'; ctx.beginPath(); ctx.arc(466, 54, 6, 0, 7); ctx.fill();
            txt('kéo lên đều tay ↑', 222, 96, 13.5, '#1d4ed8');
            label('Lớp hữu cơ: adipoyl chloride trong hexane', bx + 34, iface - 24, bx + 40, iface - 26);
            label('Lớp nước: hexamethylenediamine + NaOH', bx + 34, iface + 46, bx + 40, iface + 44);
            label('Mặt phân cách: nơi polymer tạo thành', bx + bw - 36, iface, bx + bw - 42, iface);
            label('Sợi tơ nylon-6,6 đang kéo', 306, 150, 306, 152);
            label('Kẹp gắp kéo sợi', 438, 62, 428, 66);
            label('Ống cuốn sợi nylon', sx, sy, sx + 34, sy + 8);
        }
        function sceneDotSoi() {
            var aTam = vAmt('tam'), aNylon = vAmt('nylon'), aBong = vAmt('bong');
            caption(aBong > 0.5 ? 'Sợi bông: cháy nhanh, mùi giấy cháy, tro mịn'
                : aNylon > 0.5 ? 'Tơ nylon: nóng chảy thành giọt, đông cứng lại'
                : 'Tơ tằm: mùi tóc cháy, cặn vo viên giòn');
            alcoholLamp(282, TABLE, 0.52 + aBong * 0.38 - aNylon * 0.14 + R * 0.1);
            var tipX = 396, tipY = 198, burnX = 294 + aNylon * 18, burnY = 246 - aNylon * 10;
            /* khói: tơ tằm nhiều nhất, bông ít nhất */
            var smokeAmt = aTam * 1 + aNylon * 0.45 + aBong * 0.22;
            ctx.save();
            for (var i = 0; i < 16; i++) {
                var prog = (rnd(i * 11) + t * 0.3) % 1;
                ctx.fillStyle = 'rgba(100,116,139,' + (0.42 * smokeAmt * (1 - prog) * (0.5 + R * 0.7)) + ')';
                ctx.beginPath();
                ctx.arc(burnX + Math.sin(t * 2 + i * 1.7) * 14 * prog - prog * 26, burnY - 16 - prog * 108, 5 + prog * 15, 0, 7);
                ctx.fill();
            }
            ctx.restore();
            /* ngọn lửa lan trên sợi: bông cháy bùng, tằm cháy vừa, nylon gần như chỉ chảy */
            var flameAmt = aBong * 1 + aTam * 0.5 + aNylon * 0.14;
            if (flameAmt > 0.03) {
                ctx.save(); ctx.globalAlpha = Math.min(1, flameAmt);
                var fh = (34 + R * 26) * (0.55 + flameAmt * 0.6);
                [['rgba(234,88,12,.55)', 1], ['rgba(249,115,22,.8)', 0.72], ['rgba(250,204,21,.95)', 0.45]].forEach(function (L, li) {
                    var fw = 40 * L[1] * (0.7 + flameAmt * 0.5), wob = Math.sin(t * 10 + li * 2) * 5;
                    ctx.beginPath();
                    ctx.moveTo(burnX - fw / 2, burnY + 8);
                    ctx.bezierCurveTo(burnX - fw * 0.6, burnY - fh * 0.4, burnX - fw * 0.15 + wob, burnY - fh * 0.8, burnX + wob, burnY - fh);
                    ctx.bezierCurveTo(burnX + fw * 0.25 + wob, burnY - fh * 0.7, burnX + fw * 0.6, burnY - fh * 0.35, burnX + fw / 2, burnY + 8);
                    ctx.closePath(); ctx.fillStyle = L[0]; ctx.fill();
                });
                ctx.restore();
            }
            /* nhúm sợi gắp đưa vào lửa: nylon co ngắn lại, bông đỏ rực ở đầu cháy */
            var strandCol = mix(mix('#fbbf24', '#7dd3fc', aNylon), '#f8fafc', aBong);
            var nStrand = Math.round(5 + R * 6);
            ctx.save(); ctx.lineCap = 'round';
            for (var si = 0; si < nStrand; si++) {
                var off = (si - (nStrand - 1) / 2) * 4.2;
                [[ 'rgba(100,116,139,.6)', 5 ], [ strandCol, 2.7 ]].forEach(function (pass) {
                    ctx.strokeStyle = pass[0]; ctx.lineWidth = pass[1];
                    ctx.beginPath();
                    ctx.moveTo(tipX + off * 0.4, tipY + Math.abs(off) * 0.5);
                    ctx.quadraticCurveTo((tipX + burnX) / 2 + off, (tipY + burnY) / 2 - 14 + off,
                        burnX + off * (0.7 - aNylon * 0.45), burnY + Math.sin(si * 2.3) * 6);
                    ctx.stroke();
                });
            }
            ctx.restore();
            if (aBong > 0.03) { /* đầu sợi bông đỏ rực + tro bay */
                ctx.save(); ctx.globalAlpha = aBong;
                var glow = ctx.createRadialGradient(burnX, burnY, 2, burnX, burnY, 30);
                glow.addColorStop(0, 'rgba(249,115,22,.95)'); glow.addColorStop(1, 'rgba(249,115,22,0)');
                ctx.fillStyle = glow; ctx.beginPath(); ctx.arc(burnX, burnY, 30, 0, 7); ctx.fill();
                for (var f = 0; f < 9; f++) {
                    var fp = (rnd(f * 7) + t * 0.4) % 1;
                    ctx.fillStyle = 'rgba(148,163,184,.9)';
                    ctx.beginPath(); ctx.arc(burnX - 8 + rnd(f * 3) * 30, burnY + 14 + fp * 62, 2.6, 0, 7); ctx.fill();
                }
                ctx.restore();
            }
            if (aTam > 0.03) { /* vo viên đen giòn ở đầu tơ tằm */
                ctx.save(); ctx.globalAlpha = aTam;
                ctx.fillStyle = '#1f2937';
                ctx.beginPath(); ctx.arc(burnX, burnY + 4, 9 + R * 4, 0, 7); ctx.fill();
                ctx.fillStyle = 'rgba(255,255,255,.35)';
                ctx.beginPath(); ctx.arc(burnX - 3, burnY, 3, 0, 7); ctx.fill();
                ctx.restore();
            }
            if (aNylon > 0.03) { /* giọt nylon nóng chảy kéo dài rồi rơi */
                ctx.save(); ctx.globalAlpha = aNylon;
                var dropP = (t * 0.45) % 1;
                ctx.fillStyle = 'rgba(245,158,11,.92)';
                ctx.beginPath(); ctx.ellipse(burnX, burnY + 12, 7 + R * 3, 12 + R * 5, 0, 0, 7); ctx.fill();
                ctx.beginPath(); ctx.ellipse(burnX, burnY + 26 + dropP * 58, 5, 7.5, 0, 0, 7); ctx.fill();
                ctx.fillStyle = 'rgba(255,255,255,.75)';
                ctx.beginPath(); ctx.arc(burnX - 2.5, burnY + 8, 2.4, 0, 7); ctx.fill();
                ctx.restore();
            }
            /* kẹp gắp kim loại từ phải */
            line(552, 104, tipX, tipY - 4, '#475569', 7);
            line(562, 132, tipX + 6, tipY + 8, '#64748b', 7);
            line(552, 104, tipX, tipY - 4, '#cbd5e1', 2.4);
            /* đĩa sứ hứng cặn bên phải đèn */
            shadow(468, 118);
            ctx.fillStyle = '#f8fafc'; ctx.strokeStyle = '#94a3b8'; ctx.lineWidth = 2.4;
            ctx.beginPath(); ctx.ellipse(468, TABLE - 8, 56, 13, 0, 0, 7); ctx.fill(); ctx.stroke();
            ctx.beginPath(); ctx.ellipse(468, TABLE - 11, 42, 8.5, 0, 0, 7);
            ctx.fillStyle = '#e2e8f0'; ctx.fill();
            if (aTam > 0.03) { ctx.save(); ctx.globalAlpha = aTam; ctx.fillStyle = '#1f2937'; ctx.beginPath(); ctx.arc(452, TABLE - 16, 8, 0, 7); ctx.fill(); ctx.restore(); }
            if (aNylon > 0.03) { ctx.save(); ctx.globalAlpha = aNylon; ctx.fillStyle = 'rgba(217,119,6,.95)'; ctx.beginPath(); ctx.ellipse(468, TABLE - 15, 11, 7, 0, 0, 7); ctx.fill(); ctx.fillStyle = 'rgba(255,255,255,.7)'; ctx.beginPath(); ctx.arc(464, TABLE - 18, 3, 0, 7); ctx.fill(); ctx.restore(); }
            if (aBong > 0.03) { ctx.save(); ctx.globalAlpha = aBong; ctx.fillStyle = 'rgba(148,163,184,.95)'; ctx.beginPath(); ctx.ellipse(484, TABLE - 14, 20, 6, 0, 0, 7); ctx.fill(); ctx.fillStyle = 'rgba(226,232,240,.98)'; ctx.beginPath(); ctx.ellipse(480, TABLE - 17, 13, 4, 0, 0, 7); ctx.fill(); ctx.restore(); }
            txt(aBong > 0.5 ? 'mùi giấy cháy' : aNylon > 0.5 ? 'mùi nhựa nóng chảy' : 'mùi tóc cháy', 148, 118, 14, '#7c2d12');
            label('Mẫu sợi đang đốt', burnX, burnY, burnX + 26, burnY - 26);
            label('Kẹp gắp kim loại', 500, 128, 492, 132);
            label('Đèn cồn', 282, TABLE - 20, 248, TABLE - 22);
            label('Khói khi đốt sợi', 250, 150, 262, 152);
            label('Đĩa sứ hứng cặn sau đốt', 468, TABLE - 12, 500, TABLE - 14);
        }
        function scenePVCBeilstein() {
            caption('Beilstein: PVC nhuộm ngọn lửa xanh lục');
            alcoholLamp(262, TABLE, 0.58 + R * 0.3);
            /* ngọn lửa xanh lục phủ quanh đầu dây đồng */
            var gx = 262, gBase = TABLE - 40, gTip = gBase - (74 + R * 42);
            ctx.save();
            [['rgba(5,150,105,.58)', 1], ['rgba(16,185,129,.78)', 0.74], ['rgba(52,211,153,.92)', 0.5], ['rgba(167,243,208,.97)', 0.28]].forEach(function (L, li) {
                var fw = 58 * L[1] * (0.75 + R * 0.45), fh = (gBase - gTip) * L[1];
                var wob = Math.sin(t * 9 + li * 1.8) * (6 - li);
                ctx.beginPath();
                ctx.moveTo(gx - fw / 2, gBase);
                ctx.bezierCurveTo(gx - fw * 0.62, gBase - fh * 0.42, gx - fw * 0.16 + wob * 0.6, gBase - fh * 0.8, gx + wob, gBase - fh);
                ctx.bezierCurveTo(gx + fw * 0.22 + wob * 0.6, gBase - fh * 0.72, gx + fw * 0.62, gBase - fh * 0.4, gx + fw / 2, gBase);
                ctx.closePath(); ctx.fillStyle = L[0]; ctx.fill();
            });
            for (var i = 0; i < 12; i++) {
                var prog = (rnd(i * 7) + t * 0.5) % 1;
                ctx.fillStyle = 'rgba(16,185,129,' + (0.85 * (1 - prog)) + ')';
                ctx.beginPath();
                ctx.arc(gx + (rnd(i * 3) - 0.5) * 54, gBase - prog * (gBase - gTip + 34), 3, 0, 7);
                ctx.fill();
            }
            ctx.restore();
            /* dây đồng đầu vòng đưa vào ngọn lửa, cán cầm bên phải */
            line(552, 82, 438, 146, '#334155', 10);
            line(438, 146, 292, 224, '#b45309', 5.5);
            line(438, 146, 292, 224, '#f59e0b', 2);
            ctx.save(); ctx.strokeStyle = '#b45309'; ctx.lineWidth = 5;
            ctx.beginPath(); ctx.arc(278, 230, 15, 0, 7); ctx.stroke();
            ctx.strokeStyle = '#fbbf24'; ctx.lineWidth = 2;
            ctx.beginPath(); ctx.arc(278, 230, 15, Math.PI * 0.9, Math.PI * 1.7); ctx.stroke();
            ctx.restore();
            /* mẫu PVC dạng thanh, kẹp gắp từ trái chạm vào đầu vòng dây đồng */
            ctx.save(); ctx.translate(196, 188); ctx.rotate(0.52);
            ctx.fillStyle = '#e2e8f0'; ctx.strokeStyle = '#64748b'; ctx.lineWidth = 2.4;
            ctx.beginPath();
            if (ctx.roundRect) ctx.roundRect(-78, -14, 156, 28, 7); else ctx.rect(-78, -14, 156, 28);
            ctx.fill(); ctx.stroke();
            ctx.strokeStyle = 'rgba(100,116,139,.45)'; ctx.lineWidth = 2;
            line(-70, 0, 62, 0, 'rgba(100,116,139,.45)', 2);
            ctx.fillStyle = 'rgba(16,185,129,.5)';
            ctx.beginPath(); ctx.ellipse(72, 0, 10, 12, 0, 0, 7); ctx.fill();
            ctx.restore();
            line(52, 66, 140, 140, '#475569', 7);
            line(76, 52, 148, 128, '#64748b', 7);
            line(52, 66, 140, 140, '#cbd5e1', 2.4);
            /* đĩa sứ đựng mẫu PVC dự phòng bên phải */
            shadow(486, 124);
            ctx.fillStyle = '#f8fafc'; ctx.strokeStyle = '#94a3b8'; ctx.lineWidth = 2.4;
            ctx.beginPath(); ctx.ellipse(486, TABLE - 8, 58, 13, 0, 0, 7); ctx.fill(); ctx.stroke();
            ctx.save(); ctx.translate(486, TABLE - 22); ctx.rotate(-0.16);
            ctx.fillStyle = '#e2e8f0'; ctx.strokeStyle = '#64748b';
            ctx.fillRect(-42, -8, 84, 16); ctx.strokeRect(-42, -8, 84, 16);
            ctx.restore();
            ctx.save(); ctx.translate(472, TABLE - 36); ctx.rotate(0.22);
            ctx.fillStyle = '#cbd5e1'; ctx.strokeStyle = '#64748b';
            ctx.fillRect(-34, -7, 68, 14); ctx.strokeRect(-34, -7, 68, 14);
            ctx.restore();
            txt('xanh lục = có halogen (Cl)', 116, 306, 13.5, '#047857');
            label('Dây đồng đầu vòng (Beilstein)', 368, 182, 368, 184);
            label('Ngọn lửa xanh lục', gx, 252, gx - 30, 254);
            label('Mẫu nhựa PVC', 196, 188, 182, 172);
            label('Kẹp gắp mẫu PVC', 104, 104, 100, 100);
            label('Đèn cồn', 262, TABLE - 20, 228, TABLE - 22);
            label('Đĩa sứ đựng mẫu PVC', 486, TABLE - 14, 522, TABLE - 16);
        }
        /* ---------- chọn cảnh theo từng thí nghiệm ---------- */
        var SCENES = {
            'hoa11-chung-cat': sceneDistillation,
            'hoa10-pha-dung-dich': scenePrepareSolution,
            'hoa10-chi-thi': sceneIndicator,
            'hoa10-zn-hcl': function () {
                sceneTestTubeReaction({ caption: 'Zn + HCl: bọt khí H₂ sủi, thử bằng que đóm', cTop: 'rgba(186,230,253,.9)', cBot: 'rgba(56,189,248,.85)', bubbles: Math.round(6 + R * 22), solid: '#94a3b8', steam: true, mainLabel: 'Ống nghiệm: Zn + HCl', sideLabel: 'Ống HCl dự phòng', side2Label: 'Ống nước cất' });
                line(392, 120, 292, TABLE - 230, '#b45309', 5);
                ctx.fillStyle = '#f59e0b'; ctx.beginPath(); ctx.arc(288, TABLE - 232, 7 + Math.sin(t * 12) * 2, 0, 7); ctx.fill();
                label('Que đóm đang cháy: H₂ nổ nhỏ', 452, 104, 392, 122);
            },
            'hoa10-dieu-che-o2': function () {
                sceneGasCollect({ caption: 'Điều chế O₂: đun KMnO₄, thu khí bằng cách đẩy nước', cTop: 'rgba(216,180,254,.9)', cBot: 'rgba(126,34,206,.9)', solid: '#581c87', gas: 'O₂', tubeLabel: 'Ống nghiệm chịu nhiệt: KMnO₄' });
            },
            'hoa10-nhan-biet-halide': function () {
                var aBr = vAmt('br'), aI = vAmt('i');
                var pCol = mix(mix('#f8fafc', '#fde68a', aBr), '#eab308', aI);
                sceneTestTubeReaction({ single: true, caption: aI > 0.5 ? 'Ion I⁻ + AgNO₃: kết tủa AgI vàng đậm' : aBr > 0.5 ? 'Ion Br⁻ + AgNO₃: kết tủa AgBr vàng nhạt' : 'Ion Cl⁻ + AgNO₃: kết tủa AgCl trắng', cTop: mix(mix('#f8fafc', '#fef9c3', aBr), '#fef08a', aI), cBot: mix(mix('#e2e8f0', '#fde68a', aBr), '#facc15', aI), precip: pCol, precipAmt: 0.3 + R * 0.7, dropperColor: 'rgba(148,163,184,.95)', dropperLabel: 'Nhỏ AgNO₃', mainLabel: aI > 0.5 ? 'Kết tủa AgI vàng đậm' : aBr > 0.5 ? 'Kết tủa AgBr vàng nhạt' : 'Kết tủa AgCl trắng' });
            },
            'hoa10-cl2-tay-mau': function () {
                caption('Cl₂ tẩy màu: giấy màu ẩm nhạt dần trong bình khí chlorine');
                var bx = 196, bw = 228, bh = 216, by = TABLE - bh;
                beaker(bx, by, bw, bh, 0.9, 'rgba(190,242,100,' + (0.35 + R * 0.4) + ')', 'rgba(101,163,13,' + (0.3 + R * 0.45) + ')', 4);
                ctx.fillStyle = '#475569'; ctx.fillRect(bx - 8, by - 14, bw + 16, 14);
                /* giấy màu treo */
                line(310, by, 310, by + 44, '#64748b', 3);
                ctx.fillStyle = mix('#ec4899', '#f8fafc', R);
                ctx.fillRect(272, by + 44, 76, 104);
                ctx.strokeStyle = '#be185d'; ctx.lineWidth = 2.2; ctx.strokeRect(272, by + 44, 76, 104);
                txt('giấy màu', 310, by + 96, 12, mix('#ffffff', '#94a3b8', R));
                for (var i = 0; i < 14; i++) {
                    ctx.fillStyle = 'rgba(132,204,22,.75)';
                    ctx.beginPath();
                    ctx.arc(bx + 24 + ((rnd(i * 7) + t * 0.05) % 1) * (bw - 48), by + 30 + rnd(i * 3) * (bh - 60), 4.4, 0, 7); ctx.fill();
                }
                label('Bình kín chứa khí Cl₂', 310, 52, 310, by - 12, 'center');
                label('Giấy màu ẩm mất màu dần', 486, 150, 356, by + 80);
                label('Nắp đậy kín (Cl₂ độc)', 120, by - 34, bx + 30, by - 8, 'center');
            },
            'hoa10-toc-do-nhiet-do': function () {
                sceneBeakerReaction({ caption: 'Tốc độ phản ứng: nhiệt độ cao, dung dịch nhanh đục', cTop: mix('#e0f2fe', '#fef9c3', R), cBot: mix('#7dd3fc', '#fde047', R), frac: 0.72, bubbles: Math.round(3 + R * 14), thermo: true, steam: R > 0.4, mainLabel: 'Na₂S₂O₃ + HCl: lưu huỳnh kết tủa', precip: 'rgba(250,204,21,.9)' });
                txt('✚', 291, TABLE - 128, 30, 'rgba(30,41,59,' + (1 - R * 0.85) + ')');
                label('Dấu chữ thập bị che mờ', 128, TABLE - 150, 250, TABLE - 128, 'right');
                stopwatch(516, 130, 'bấm giờ độ đục');
            },
            'hoa11-can-bang-no2': sceneNO2Equilibrium,
            'hoa11-ph': scenePHMeter,
            'hoa11-chuan-do': sceneTitration,
            'hoa11-nh3-hcl': function () {
                caption('NH₃ + HCl: khói trắng NH₄Cl giữa hai đầu đũa');
                beaker(96, TABLE - 118, 128, 118, 0.62, 'rgba(186,230,253,.9)', 'rgba(56,189,248,.85)', 3);
                beaker(396, TABLE - 118, 128, 118, 0.62, 'rgba(254,215,170,.9)', 'rgba(249,115,22,.8)', 3);
                line(196, 108, 286, 196, 'rgba(100,140,180,.95)', 7);
                line(424, 108, 334, 196, 'rgba(100,140,180,.95)', 7);
                steam(310, 210, Math.round(6 + R * 12), 46);
                ctx.save();
                for (var i = 0; i < 22; i++) {
                    var prog = (rnd(i * 7) + t * 0.3) % 1;
                    ctx.fillStyle = 'rgba(255,255,255,' + (0.85 * (1 - prog)) + ')';
                    ctx.beginPath();
                    ctx.arc(310 + (rnd(i * 3) - 0.5) * 90, 206 - prog * 74, 5 + prog * 13, 0, 7); ctx.fill();
                }
                ctx.restore();
                label('Cốc NH₃ đặc', 160, TABLE - 152, 160, TABLE - 92, 'center');
                label('Cốc HCl đặc', 460, TABLE - 152, 460, TABLE - 92, 'center');
                label('Đũa thủy tinh nhúng dung dịch', 170, 84, 220, 140, 'center');
                label('Khói trắng NH₄Cl', 310, 104, 310, 176, 'center');
            },
            'hoa11-hno3-cu': function () {
                sceneTestTubeReaction({ caption: 'Cu + HNO₃ đặc: khí NO₂ nâu đỏ, dung dịch xanh lam', cTop: mix('#bae6fd', '#93c5fd', R), cBot: mix('#38bdf8', '#2563eb', R), bubbles: Math.round(6 + R * 20), solid: '#c2410c', steam: true, mainLabel: 'Ống nghiệm: Cu + HNO₃ đặc', sideLabel: 'Ống HNO₃ dự phòng' });
                ctx.save();
                for (var i = 0; i < 12; i++) {
                    var prog = (rnd(i * 7) + t * 0.4) % 1;
                    ctx.fillStyle = 'rgba(146,64,14,' + (0.55 * (1 - prog)) + ')';
                    ctx.beginPath(); ctx.arc(250 + (rnd(i * 3) - 0.5) * 56, TABLE - 224 - prog * 66, 6 + prog * 13, 0, 7); ctx.fill();
                }
                ctx.restore();
                label('Khí NO₂ nâu đỏ (tủ hút!)', 420, 92, 282, TABLE - 250);
            },
            'hoa11-h2so4-duong': sceneSugarAcid,
            'hoa11-so2-tay-mau': function () {
                sceneTestTubeReaction({ caption: 'SO₂ làm mất màu nước bromine', cTop: mix('#fdba74', '#e0f2fe', R), cBot: mix('#ea580c', '#7dd3fc', R), bubbles: Math.round(6 + R * 16), gasIn: 'Khí SO₂ dẫn vào', mainLabel: 'Nước bromine mất màu dần', sideLabel: 'Ống nước Br₂ gốc', sideTop: 'rgba(253,186,116,.95)', sideBot: 'rgba(234,88,12,.9)' });
            },
            'hoa11-co2-voi': function () {
                var cloud = VAR ? vAmt('it') : Math.sin(R * Math.PI);
                sceneTestTubeReaction({ single: true, caption: vAmt('du') > 0.5 ? 'Sục dư CO₂: kết tủa tan, dung dịch trong trở lại' : 'Sục ít CO₂: nước vôi đục trắng CaCO₃', cTop: mix('#e0f2fe', '#f8fafc', cloud), cBot: mix('#7dd3fc', '#e2e8f0', cloud), bubbles: Math.round(6 + R * 16), precip: 'rgba(248,250,252,.95)', precipAmt: cloud * (0.3 + R * 0.7), gasIn: 'Khí CO₂ sục vào', mainLabel: vAmt('du') > 0.5 ? 'Ca(HCO₃)₂ tan: trong trở lại' : 'Kết tủa CaCO₃ đục trắng' });
            },
            'hoa11-methane-chay': function () { sceneBurningGas({ caption: 'Đốt CH₄: lửa xanh, hơi nước đọng, CO₂ làm đục nước vôi', gas: 'CH₄', limewater: true }); },
            'hoa11-ethene-br2': function () {
                sceneTestTubeReaction({ caption: 'Ethylene + Br₂: phản ứng cộng làm mất màu bromine', cTop: mix('#fdba74', '#e0f2fe', R), cBot: mix('#ea580c', '#7dd3fc', R), bubbles: Math.round(6 + R * 16), gasIn: 'Khí C₂H₄ dẫn vào', mainLabel: 'Nước bromine mất màu', sideLabel: 'Ống nước Br₂ gốc', sideTop: 'rgba(253,186,116,.95)', sideBot: 'rgba(234,88,12,.9)' });
            },
            'hoa11-ethyne-agno3': function () {
                sceneTestTubeReaction({ caption: 'Acetylene + AgNO₃/NH₃: kết tủa vàng nhạt Ag₂C₂', cTop: 'rgba(254,249,195,.92)', cBot: 'rgba(253,224,71,.85)', bubbles: Math.round(5 + R * 12), precip: 'rgba(234,179,8,.94)', gasIn: 'Khí C₂H₂ dẫn vào', mainLabel: 'Dung dịch AgNO₃/NH₃', sideLabel: 'Ống thuốc thử gốc' });
            },
            'hoa11-phenol-br2': function () {
                sceneTestTubeReaction({ caption: 'Phenol + nước bromine: kết tủa trắng tribromophenol', cTop: mix('#fdba74', '#f8fafc', R), cBot: mix('#ea580c', '#e2e8f0', R), precip: 'rgba(248,250,252,.96)', dropperColor: 'rgba(234,88,12,.92)', dropperLabel: 'Nhỏ nước bromine', mainLabel: 'Dung dịch phenol', sideLabel: 'Ống phenol gốc' });
            },
            'hoa12-ester-hoa': function () {
                caption('Ester hóa: đun hồi lưu, ester thơm tách lớp trên nước lạnh');
                stand(96, 66);
                var fx = 206, fy = 244;
                alcoholLamp(fx, TABLE, 0.4 + R * 0.6);
                tripod(fx, TABLE - 62);
                roundFlask(fx, fy, 54, 66, 0.5, 'rgba(254,249,195,.9)', 'rgba(245,158,11,.85)', Math.round(4 + R * 18));
                clampArm(96, 150, fx - 12); clampJaw(fx, 150, 28);
                /* ống sinh hàn hồi lưu thẳng đứng */
                ctx.save();
                ctx.fillStyle = 'rgba(186,230,253,.65)'; ctx.fillRect(fx - 17, 58, 34, 104);
                ctx.strokeStyle = GLASS; ctx.lineWidth = 2.4; ctx.strokeRect(fx - 17, 58, 34, 104);
                ctx.fillStyle = 'rgba(255,255,255,.55)'; ctx.fillRect(fx - 6, 52, 12, 118);
                ctx.strokeRect(fx - 6, 52, 12, 118);
                for (var i = 0; i < 8; i++) {
                    var prog = (rnd(i * 7) + t * 0.4) % 1;
                    ctx.fillStyle = 'rgba(56,189,248,.85)';
                    ctx.beginPath(); ctx.arc(fx + (rnd(i * 3) - 0.5) * 7, 66 + prog * 92, 2.6, 0, 7); ctx.fill();
                }
                ctx.restore();
                arrow(fx + 34, 150, fx + 20, 138, '#0284c7', 3);
                arrow(fx + 20, 72, fx + 36, 60, '#0284c7', 3);
                label('Nước vào', fx + 76, 146, fx + 34, 148);
                label('Nước ra', fx + 76, 56, fx + 34, 64);
                label('Ống sinh hàn hồi lưu', fx - 24, 84, fx - 16, 110, 'right');
                label('Bình cầu: acid + alcohol + H₂SO₄ đặc', fx, 36, fx, 58, 'center');
                /* cốc nước lạnh hứng ester */
                beaker(416, TABLE - 116, 128, 116, 0.7, 'rgba(186,230,253,.92)', 'rgba(56,189,248,.85)', 0);
                ctx.fillStyle = 'rgba(253,224,71,' + (0.35 + R * 0.6) + ')';
                ctx.beginPath(); ctx.ellipse(480, TABLE - 116 + 116 * 0.3, 56, 9 + R * 5, 0, 0, 7); ctx.fill();
                label('Cốc nước lạnh: lớp ester thơm nổi', 480, TABLE - 152, 480, TABLE - 84, 'center');
                label('Đèn cồn đun cách thủy', 96, TABLE - 30, 176, TABLE - 24, 'right');
            },
            'hoa12-xa-phong': sceneSoap,
            'hoa12-trang-bac': sceneSilverMirror,
            'hoa12-tinh-bot-iot': function () {
                var hot = vAmt('dun');
                sceneTestTubeReaction({ single: true, caption: hot > 0.5 ? 'Đun nóng: phức tinh bột–iodine bị phá, mất màu xanh tím' : vAmt('nguoi') > 0.5 ? 'Để nguội: màu xanh tím trở lại' : 'Nhiệt độ thường: tinh bột + iodine xanh tím đậm', cTop: mix('#312e81', '#e0f2fe', hot), cBot: mix('#1e1b4b', '#7dd3fc', hot), dropperColor: 'rgba(146,64,14,.92)', dropperLabel: 'Nhỏ dung dịch iodine', mainLabel: hot > 0.5 ? 'Hồ tinh bột đã mất màu' : 'Phức tinh bột–I₂ xanh tím', heat: hot > 0.02, heatAlpha: hot, steam: hot > 0.3 });
            },
            'hoa12-biuret': function () {
                sceneTestTubeReaction({ caption: 'Biuret: protein + Cu²⁺/kiềm cho màu tím', cTop: mix('#bae6fd', '#d8b4fe', R), cBot: mix('#38bdf8', '#9333ea', R), dropperColor: 'rgba(37,99,235,.92)', dropperLabel: 'Nhỏ CuSO₄ loãng', mainLabel: 'Lòng trắng trứng + NaOH', sideLabel: 'Ống protein gốc', sideTop: 'rgba(254,249,195,.92)', sideBot: 'rgba(250,204,21,.8)' });
            },
            'hoa12-na-nuoc': sceneSodiumWater,
            'hoa12-al-naoh': function () {
                sceneTestTubeReaction({ caption: 'Al + NaOH: bọt khí H₂, lá nhôm tan dần', cTop: 'rgba(186,230,253,.9)', cBot: 'rgba(56,189,248,.85)', bubbles: Math.round(6 + R * 22), solid: '#cbd5e1', steam: true, mainLabel: 'Ống nghiệm: Al + NaOH', sideLabel: 'Ống NaOH dự phòng' });
            },
            'hoa12-fe-cuso4': sceneCopperNail,
            'hoa12-dien-phan-cuso4': sceneElectrolysis,
            'hoa12-pin-zn-cu': sceneDaniell,
            'hoa12-phuc-cu-nh3': function () {
                var du = VAR ? vAmt('du') : R;
                sceneTestTubeReaction({ single: true, caption: du > 0.5 ? 'NH₃ dư: kết tủa tan, phức [Cu(NH₃)₄]²⁺ xanh lam đậm' : 'Nhỏ ít NH₃: kết tủa Cu(OH)₂ xanh nhạt', cTop: mix('#93c5fd', '#1d4ed8', du), cBot: mix('#3b82f6', '#172554', du), precip: 'rgba(147,197,253,.92)', precipAmt: (1 - du) * (0.3 + R * 0.7), dropperColor: 'rgba(186,230,253,.95)', dropperLabel: 'Nhỏ dung dịch NH₃', mainLabel: du > 0.5 ? 'Phức [Cu(NH₃)₄]²⁺ xanh lam đậm' : 'Kết tủa Cu(OH)₂ xanh nhạt' });
            },
            'hoa12-cromat': sceneChromate,
            'hoa12-an-mon': sceneCorrosion,
            'hoa12-nhiet-phan-caco3': function () {
                sceneGasCollect({ caption: 'Nung CaCO₃: CO₂ thoát ra làm đục nước vôi', cTop: 'rgba(248,250,252,.95)', cBot: 'rgba(203,213,225,.95)', solid: '#f8fafc', gas: 'CO₂', tubeLabel: 'Ống nghiệm chịu nhiệt: CaCO₃', heat: 1 });
            },
            'li10-roi-tu-do': sceneFreeFall,
            'li10-thang-deu': function () { sceneTrackCart({ caption: 'Chuyển động thẳng đều: quãng đường mỗi giây bằng nhau', cartText: 'xe' }); },
            'li10-nem-ngang': sceneProjectile,
            'li10-ma-sat': sceneFriction,
            'li10-hooke': function () { sceneSpringStand({ caption: 'Định luật Hooke: độ dãn tỉ lệ với lực treo', massText: 'quả cân' }); },
            'li10-hop-luc': sceneForceTable,
            'li10-moment': sceneLever,
            'li10-dong-luong': function () { sceneTrackCart({ caption: 'Va chạm mềm: động lượng hệ được bảo toàn', two: true }); },
            'li10-cong-suat': sceneStairs,
            'li10-rong-roc': sceneIncline,
            'li11-lo-xo-dao-dong': function () { sceneSpringStand({ caption: 'Con lắc lò xo dao động quanh vị trí cân bằng', oscillate: true, massText: 'm' }); },
            'li11-con-lac-don': scenePendulum,
            'li11-song-dung': sceneStandingWave,
            'li11-song-am': sceneResonance,
            'li11-tu-dien': sceneCapacitor,
            'li11-ohm': function () { sceneCircuitBasic({ caption: 'Định luật Ohm: đo U, I khi thay đổi biến trở' }); },
            'li11-mac-noi-tiep': function () {
                var ss = vAmt('ss');
                sceneCircuitBasic({ caption: ss > 0.5 ? 'Mắc song song: 1/R = 1/R₁ + 1/R₂, dòng tổng lớn hơn' : 'Mắc nối tiếp: R = R₁ + R₂, cùng một dòng điện', resistors: true, parallel: ss });
            },
            'li11-cong-suat-dien': function () { sceneCircuitBasic({ caption: 'Công suất điện: P = UI, đèn sáng theo công suất', bulb: true }); },
            'li11-tu-truong-day': sceneOersted,
            'li11-luc-tu': sceneMagneticForce,
            'li11-cam-ung': sceneInduction,
            'li11-khuc-xa': sceneRefraction,
            'li11-thau-kinh': sceneLens,
            'li11-lang-kinh': function () { scenePrism({ caption: 'Tán sắc: lăng kính tách ánh sáng trắng thành dải màu', spectrum: true }); },
            'li12-boyle': function () { sceneGasLaw({ caption: 'Boyle đẳng nhiệt: nén thể tích, áp suất tăng' }); },
            'li12-charles': function () { sceneGasLaw({ caption: 'Charles đẳng áp: đun nóng, cột khí dài ra', charles: true }); },
            'li12-nhiet-dung': function () { sceneCalorimeter({ caption: 'Nhiệt dung riêng: kim loại nóng truyền nhiệt cho nước', metal: true }); },
            'li12-nong-chay': function () { sceneCalorimeter({ caption: 'Nhiệt nóng chảy: nước đá tan ở 0 °C trong nhiệt lượng kế', ice: true, heater: true }); },
            'li12-rlc': sceneRLC,
            'li12-bien-ap': sceneTransformer,
            'li12-giao-thoa': sceneYoung,
            'li12-quang-dien': scenePhotoelectric,
            'li12-phong-xa': sceneRadioactive,
            'li12-quang-pho': function () { scenePrism({ caption: 'Quang phổ vạch: mỗi nguyên tố cho vạch sáng riêng', spectrum: true, lines: true, lampLabel: 'Đèn hơi nguyên tố', screenLabel: 'Màn quang phổ vạch' }); },
            'hoa12-glucose-cuoh2': sceneGlucoseCuOH2,
            'hoa12-saccharose-thuy-phan': function () {
                var sau = vAmt('sau');
                sceneTestTubeReaction({ single: true, caption: sau > 0.5 ? 'Đã thủy phân + Tollens: lớp bạc sáng bám thành ống' : 'Chưa thủy phân: saccharose không tráng bạc', cTop: mix('#e0f2fe', '#fde68a', sau), cBot: mix('#7dd3fc', '#d97706', sau), bubbles: Math.round(sau * (4 + R * 14)), precip: 'rgba(203,213,225,.95)', precipAmt: sau * (0.3 + R * 0.7), dropperColor: 'rgba(186,230,253,.95)', dropperLabel: sau > 0.5 ? 'Thêm thuốc thử Tollens' : 'Nhỏ H₂SO₄ loãng, đun thủy phân', mainLabel: sau > 0.5 ? 'Glucose + fructose: tráng bạc' : 'Saccharose: không có –CHO', heat: sau < 0.98, heatAlpha: 1 - sau, steam: sau < 0.6 });
            },
            'hoa12-aniline-br2': function () {
                sceneTestTubeReaction({ caption: 'Aniline + nước bromine: kết tủa trắng ngay', cTop: mix('#fdba74', '#f8fafc', R), cBot: mix('#ea580c', '#e2e8f0', R), precip: 'rgba(248,250,252,.97)', dropperColor: 'rgba(234,88,12,.92)', dropperLabel: 'Nhỏ nước bromine', mainLabel: 'Dung dịch aniline', sideLabel: 'Ống aniline gốc' });
            },
            'hoa12-nhan-biet-fe': function () {
                var a3 = vAmt('fe3'), aK = vAmt('kscn');
                var cTop = mix(mix('#dcfce7', '#fecaca', a3), '#fca5a5', aK);
                var cBot = mix(mix('#86efac', '#b45309', a3), '#991b1b', aK);
                var pCol = mix(mix('#bbf7d0', '#92400e', a3), '#991b1b', aK);
                sceneTestTubeReaction({ single: true, caption: aK > 0.5 ? 'Fe³⁺ + KSCN: phức đỏ máu đặc trưng' : a3 > 0.5 ? 'Fe³⁺ + NaOH: kết tủa Fe(OH)₃ nâu đỏ' : 'Fe²⁺ + NaOH: Fe(OH)₂ trắng xanh, hóa nâu trong không khí', cTop: cTop, cBot: cBot, precip: pCol, precipAmt: (1 - aK * 0.85) * (0.3 + R * 0.7), dropperColor: 'rgba(186,230,253,.95)', dropperLabel: aK > 0.5 ? 'Nhỏ dung dịch KSCN' : 'Nhỏ dung dịch NaOH', mainLabel: aK > 0.5 ? 'Phức Fe–SCN đỏ máu' : a3 > 0.5 ? 'Kết tủa Fe(OH)₃ nâu đỏ' : 'Kết tủa Fe(OH)₂ trắng xanh' });
            },
            'hoa12-aloh3-luong-tinh': function () {
                var base = vAmt('base');
                sceneTestTubeReaction({ single: true, caption: base > 0.5 ? 'Thêm NaOH dư: Al(OH)₃ tan thành Na[Al(OH)₄], trong trở lại' : 'Thêm HCl: Al(OH)₃ tan thành AlCl₃, trong trở lại', cTop: mix('#f8fafc', '#e0f2fe', R), cBot: mix('#e2e8f0', '#7dd3fc', R), precip: 'rgba(248,250,252,.96)', precipAmt: Math.max(0, 1 - R * 1.15), dropperColor: base > 0.5 ? 'rgba(37,99,235,.9)' : 'rgba(220,38,38,.9)', dropperLabel: base > 0.5 ? 'Nhỏ NaOH dư' : 'Nhỏ dung dịch HCl', mainLabel: 'Kết tủa Al(OH)₃ keo trắng tan dần' });
            },
            'hoa11-nhan-biet-nh4': function () {
                sceneTestTubeReaction({ caption: 'NH₄⁺ + NaOH đun nóng: NH₃ làm quỳ ẩm hóa xanh', cTop: 'rgba(186,230,253,.9)', cBot: 'rgba(56,189,248,.85)', bubbles: Math.round(6 + R * 18), steam: true, heat: true, mainLabel: 'NH₄Cl + NaOH đun nhẹ', sideLabel: 'Ống NH₄Cl gốc' });
                ctx.save(); ctx.fillStyle = mix('#dc2626', '#2563eb', R);
                ctx.fillRect(238, TABLE - 286, 24, 62); ctx.strokeStyle = '#475569'; ctx.lineWidth = 2; ctx.strokeRect(238, TABLE - 286, 24, 62); ctx.restore();
                label('Giấy quỳ tím ẩm hóa xanh', 360, TABLE - 300, 264, TABLE - 262);
            },
            'hoa11-nhan-biet-so4': function () {
                sceneTestTubeReaction({ caption: 'SO₄²⁻ + BaCl₂: BaSO₄ trắng không tan trong acid', cTop: 'rgba(224,242,254,.92)', cBot: 'rgba(186,230,253,.9)', precip: 'rgba(248,250,252,.97)', dropperColor: 'rgba(186,230,253,.95)', dropperLabel: 'Nhỏ BaCl₂', mainLabel: 'Dung dịch chứa SO₄²⁻', sideLabel: 'Ống mẫu gốc' });
            },
            'hoa12-dien-phan-nacl': sceneElectrolysisNaCl,
            'hoa12-cao-nuoc': function () {
                sceneBeakerReaction({ caption: 'Tôi vôi: CaO + nước tỏa nhiệt mạnh, phenolphtalein hồng', cTop: mix('#e0f2fe', '#f9a8d4', R), cBot: mix('#7dd3fc', '#ec4899', R), frac: 0.66, bubbles: Math.round(6 + R * 20), solid: '#f8fafc', thermo: true, steam: true, mainLabel: 'CaO + nước → Ca(OH)₂' });
            },
            'hoa10-dieu-che-hcl': function () {
                sceneGasCollect({ caption: 'Điều chế HCl: NaCl + H₂SO₄ đặc, khí làm quỳ ẩm hóa đỏ', cTop: 'rgba(254,215,170,.92)', cBot: 'rgba(249,115,22,.85)', solid: '#f8fafc', gas: 'HCl', tubeLabel: 'Ống nghiệm: NaCl + H₂SO₄ đặc' });
            },
            'hoa12-nhiet-nhom': sceneThermite,
            'hoa12-bao-ve-zn': sceneProtectZn,
            'hoa12-amino-acid-chi-thi': function () {
                var aGly = vAmt('gly'), aLys = vAmt('lys');
                var cTop = mix(mix('#fecaca', '#fef9c3', aGly), '#bfdbfe', aLys);
                var cBot = mix(mix('#f87171', '#facc15', aGly), '#3b82f6', aLys);
                sceneTestTubeReaction({ single: true, caption: aLys > 0.5 ? 'Lysine (dư –NH₂): quỳ tím hóa xanh' : aGly > 0.5 ? 'Glycine: gần trung tính, quỳ không đổi màu' : 'Glutamic acid (dư –COOH): quỳ tím hóa đỏ', cTop: cTop, cBot: cBot, mainLabel: aLys > 0.5 ? 'Dung dịch lysine: quỳ xanh' : aGly > 0.5 ? 'Dung dịch glycine: quỳ tím' : 'Dung dịch glutamic acid: quỳ đỏ' });
                ctx.save(); ctx.translate(266, TABLE - 268); ctx.rotate(0.24);
                ctx.fillStyle = cBot; ctx.fillRect(-7, 0, 14, 86);
                ctx.fillStyle = '#f8fafc'; ctx.fillRect(-7, 0, 14, 24);
                ctx.restore();
                label('Giấy quỳ tím', 392, TABLE - 272, 282, TABLE - 244, 'center');
            },
            'li11-suat-dien-dong': function () { sceneCircuitBasic({ caption: 'Đo E và r: U = E − Ir khi thay đổi biến trở' }); },
            'li11-dien-tro-suat': function () {
                sceneCircuitBasic({ caption: 'Điện trở suất: đo U, I trên dây hợp kim dài' });
                ruler(180, TABLE - 118, 300, false);
                label('Dây hợp kim đo chiều dài l', 330, TABLE - 148, 330, TABLE - 118, 'center');
                label('Panme đo đường kính d', 520, TABLE - 148, 492, TABLE - 116, 'center');
            },
            'li11-luc-lorentz': sceneLorentz,
            'li11-tu-cam': function () {
                var ngat = vAmt('ngat');
                sceneCircuitBasic({ caption: ngat > 0.5 ? 'Ngắt mạch: cuộn dây phóng điện, đèn lóe sáng rồi tắt chậm' : 'Đóng mạch: đèn nhánh cuộn dây sáng lên chậm do tự cảm', bulb: true, bulbGlow: ngat > 0.5 ? Math.max(0.15, 1 - R * 0.8) : 0.25 + R * 0.75 });
                coilSpring(250, 196, 110, 44, 7);
                label('Cuộn dây tự cảm L', 250, 252, 250, 222, 'center');
            },
            'li11-chiet-suat': sceneRefractiveIndex,
            'li11-cong-huong-co': function () { sceneSpringStand({ caption: 'Cộng hưởng cơ: biên độ cực đại khi f = f riêng', oscillate: true, massText: 'm' }); },
            'li10-ap-suat-chat-long': sceneLiquidPressure,
            'li10-archimedes': sceneArchimedes,
            'li12-can-bang-nhiet': function () { sceneCalorimeter({ caption: 'Cân bằng nhiệt: trộn nước nóng và nước lạnh', bubbles: Math.round(3 + R * 8) }); },
            'li10-nem-xien': sceneNemXien,
            'hoa11-ethanol-na': sceneEthanolNa,
            'hoa11-glycerol-cuoh2': sceneGlycerolCuOH2,
            'hoa10-thang-hoa-iodine': sceneIodineSublimation,
            'hoa11-benzene-br2': sceneBenzeneBr2,
            'li10-newton-2': sceneNewton2,
            'li10-bao-toan-co-nang': scenePendulumEnergy,
            'li11-giao-thoa-song-nuoc': sceneWaterInterference,
            'li11-may-phat-dien': sceneGenerator,
            'li12-dang-tich': sceneIsochoric,
            'hoa12-keo-soi-nylon66': sceneNylon66,
            'hoa12-dot-soi-phan-biet': sceneDotSoi,
            'hoa12-pvc-beilstein': scenePVCBeilstein,
        };
        var scene = SCENES[itemId];
        if (scene) scene();
        else {
        /* dự phòng theo kind (thí nghiệm thêm sau này) */
        if (kind === 'circuit') sceneCircuitBasic({ caption: 'Mạch điện thí nghiệm', bulb: true });
        else if (kind === 'lens') sceneLens();
        else if (kind === 'magnet') sceneInduction();
        else if (kind === 'spring') sceneSpringStand({ caption: 'Lò xo thí nghiệm', oscillate: true });
        else if (kind === 'pendulum') scenePendulum();
        else if (kind === 'wave') sceneStandingWave();
        else if (kind === 'drop') sceneFreeFall();
        else if (kind === 'gas') sceneGasLaw({ caption: 'Khí lí tưởng trong xi lanh' });
        else if (kind === 'electrolysis') sceneElectrolysis();
        else if (kind === 'crystal') sceneSilverMirror();
        else if (kind === 'flame') sceneBeakerReaction({ caption: 'Đun nóng chất trong cốc', cTop: 'rgba(254,215,170,.92)', cBot: 'rgba(249,115,22,.85)', bubbles: Math.round(6 + R * 18), steam: true, mainLabel: 'Cốc đun trên đèn cồn' });
        else sceneBeakerReaction({ caption: 'Phản ứng trong cốc thủy tinh', cTop: 'rgba(186,230,253,.92)', cBot: 'rgba(56,189,248,.85)', bubbles: Math.round(4 + R * 14), dropperColor: 'rgba(56,189,248,.9)', mainLabel: 'Cốc chứa dung dịch', stir: true });
        }
        drawHotspots();
        function hotspotRole(text) {
            var low = String(text).toLowerCase();
            var extra = [
                ['mặt phân cách', 'Mặt tiếp xúc giữa hai lớp dung dịch không trộn lẫn: hai monomer chỉ gặp nhau tại đây nên màng polymer tạo thành đúng ở mặt phân cách và kéo lên thành sợi liên tục.'],
                ['lớp hữu cơ', 'Lớp hexane ở trên chứa adipoyl chloride; hexane nhẹ hơn nước và không trộn lẫn với lớp nước nên tạo mặt phân cách rõ ràng.'],
                ['lớp nước', 'Lớp nước ở dưới chứa hexamethylenediamine và NaOH; NaOH trung hòa HCl sinh ra khi trùng ngưng.'],
                ['sợi tơ nylon-6,6', 'Sợi polyamide vừa tạo thành ở mặt phân cách, được kéo lên đều tay và cuốn lại; kéo càng đều sợi càng mảnh, dai.'],
                ['ống cuốn sợi', 'Cuốn sợi nylon vừa kéo để sợi không rối và thấy rõ sợi tạo thành liên tục chừng nào monomer còn gặp nhau.'],
                ['mẫu sợi đang đốt', 'Nhúm sợi gắp đưa vào mép ngọn lửa: tơ tằm cháy mùi tóc, nylon nóng chảy thành giọt, bông cháy nhanh như giấy.'],
                ['khói khi đốt sợi', 'Mùi khói là dấu hiệu phân biệt: tơ tằm mùi tóc cháy, nylon mùi nhựa nóng chảy, bông mùi giấy cháy.'],
                ['đĩa sứ hứng cặn', 'Hứng cặn sau đốt để bóp thử khi nguội: tơ tằm vo viên giòn, nylon hạt cứng, bông tro mịn nhẹ.'],
                ['xanh lục', 'Màu xanh lục do hợp chất đồng của chlorine bay hơi trong ngọn lửa — dấu hiệu nhận biết halogen (thử nghiệm Beilstein).'],
                ['dây đồng', 'Dây đồng nung sạch, chạm vào mẫu PVC rồi đưa lại vào lửa: hợp chất đồng của chlorine nhuộm ngọn lửa xanh lục.'],
                ['mẫu nhựa pvc', 'Poly(vinyl chloride) chứa khoảng 56,8% chlorine theo khối lượng; chlorine trong mẫu là nguyên nhân gây màu xanh lục Beilstein.'],
                ['đĩa sứ đựng mẫu', 'Đựng mẫu PVC dự phòng và là nơi để dây đồng nóng nguội an toàn sau khi nung.'],
                ['kẹp gắp', 'Gắp mẫu/sợi đưa vào đúng vị trí thí nghiệm mà tay không chạm hóa chất hay ngọn lửa.'],
                ['nước vào', 'Nước lạnh đi vào đầu dưới áo ống sinh hàn để làm lạnh hơi.'],
                ['nước ra', 'Nước đã nóng lên chảy ra ở đầu trên; vào dưới ra trên giúp áo nước luôn đầy.'],
                ['sinh hàn', 'Làm lạnh hơi bằng nước chảy trong áo ống, hơi ngưng tụ thành giọt lỏng.'],
                ['bình cầu', 'Chứa hỗn hợp cần đun/chưng cất; đáy tròn chịu nhiệt đều.'],
                ['bình hứng', 'Hứng chất lỏng tinh khiết ngưng tụ chảy xuống.'],
                ['khí', 'Khí sinh ra / khí cần thu và nhận biết trong thí nghiệm.'],
                ['kết tủa', 'Chất rắn không tan tạo thành, dấu hiệu nhận biết phản ứng.'],
                ['ngọn lửa', 'Cung cấp nhiệt cho phản ứng; chỉnh lửa vừa, không đun quá mạnh.'],
                ['lớp', 'Lớp chất mới tạo thành bám trên bề mặt, hiện tượng cần quan sát.'],
                ['màu', 'Màu sắc thay đổi là dấu hiệu nhận biết chất/phản ứng.'],
                ['tia', 'Tia sáng/tia bức xạ dùng để quan sát hiện tượng trong thí nghiệm.'],
                ['màn', 'Màn hứng ảnh/vân để quan sát kết quả.'],
                ['nguồn', 'Cung cấp năng lượng/ánh sáng/dòng điện cho thí nghiệm.'],
                ['cực', 'Điện cực nơi xảy ra quá trình oxi hóa hoặc khử.'],
                ['dây', 'Dẫn điện / treo vật / truyền dao động trong bố trí thí nghiệm.'],
                ['thước', 'Đo độ dài/quãng đường/độ dãn để lấy số liệu.'],
                ['đồng hồ', 'Đo thời gian hoặc đại lượng điện của thí nghiệm.'],
                ['nhiệt kế', 'Đo nhiệt độ để theo dõi quá trình đun/làm lạnh.']
            ];
            for (var i = 0; i < extra.length; i++) if (low.indexOf(extra[i][0]) >= 0) return extra[i][1];
            return apparatusRole(text);
        }
        function drawHotspots() {
            /* dấu hiệu ấn được: chấm xanh viền trắng + vòng lan tỏa nhấp nháy */
            vlabHotspots.forEach(function (h, idx) {
                var phase = (t * 0.9 + idx * 0.23) % 1;
                var sel = vlabSelected && vlabSelected.text === h.text;
                ctx.save();
                ctx.strokeStyle = 'rgba(37,99,235,' + (0.75 * (1 - phase)) + ')';
                ctx.lineWidth = 3;
                ctx.beginPath(); ctx.arc(h.x, h.y, 9 + phase * 13, 0, 7); ctx.stroke();
                ctx.fillStyle = sel ? '#f97316' : '#2563eb';
                ctx.strokeStyle = '#fff'; ctx.lineWidth = 2.6;
                ctx.beginPath(); ctx.arc(h.x, h.y, sel ? 10 : 8.5, 0, 7); ctx.fill(); ctx.stroke();
                ctx.fillStyle = '#fff'; ctx.font = 'bold 11px system-ui';
                ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
                ctx.fillText('?', h.x, h.y + 0.5);
                ctx.restore();
            });
            if (!vlabSelected) return;
            var age = Math.min(1, (performance.now() - (vlabSelected.at || 0)) / 420);
            var ease = 1 - Math.pow(1 - age, 3);
            var pop = age < 1 ? (0.55 + 0.45 * ease + Math.sin(age * Math.PI) * 0.08) : 1;
            var h = null;
            vlabHotspots.forEach(function (x) { if (x.text === vlabSelected.text) h = x; });
            if (!h) return;
            /* hộp thông tin nổi: tên + tác dụng, chữ to dễ đọc */
            var role = hotspotRole(h.text);
            /* vòng sóng bùng ra từ chấm vừa ấn + quầng sáng quanh bộ phận */
            ctx.save();
            for (var ring = 0; ring < 3; ring++) {
                var rp = Math.max(0, Math.min(1, age * 1.5 - ring * 0.22));
                if (rp <= 0 || rp >= 1) continue;
                ctx.strokeStyle = 'rgba(249,115,22,' + (0.85 * (1 - rp)) + ')';
                ctx.lineWidth = 3.5 - ring;
                ctx.beginPath(); ctx.arc(h.x, h.y, 10 + rp * 46, 0, 7); ctx.stroke();
            }
            var glow = ctx.createRadialGradient(h.x, h.y, 2, h.x, h.y, 52);
            glow.addColorStop(0, 'rgba(251,191,36,' + (0.45 * ease) + ')');
            glow.addColorStop(1, 'rgba(251,191,36,0)');
            ctx.fillStyle = glow;
            ctx.beginPath(); ctx.arc(h.x, h.y, 52, 0, 7); ctx.fill();
            ctx.restore();
            ctx.save();
            ctx.globalAlpha = ease;
            ctx.translate(h.x, h.y); ctx.scale(pop, pop); ctx.translate(-h.x, -h.y);
            ctx.font = '14px system-ui';
            var maxW = 292, words = role.split(' '), lines = [], cur = '';
            words.forEach(function (wd) {
                if (ctx.measureText(cur + ' ' + wd).width > maxW - 24 && cur) { lines.push(cur); cur = wd; }
                else cur = cur ? cur + ' ' + wd : wd;
            });
            if (cur) lines.push(cur);
            var bw = maxW, bh = 40 + lines.length * 19;
            var bx = Math.max(8, Math.min(h.x - bw / 2, W - bw - 8));
            var by = h.y - bh - 26; if (by < 42) by = Math.min(h.y + 26, H - bh - 8);
            ctx.shadowColor = 'rgba(15,23,42,.35)'; ctx.shadowBlur = 14; ctx.shadowOffsetY = 4;
            ctx.fillStyle = 'rgba(255,255,255,.98)';
            ctx.strokeStyle = '#2563eb'; ctx.lineWidth = 2;
            ctx.beginPath();
            if (ctx.roundRect) ctx.roundRect(bx, by, bw, bh, 14); else ctx.rect(bx, by, bw, bh);
            ctx.fill(); ctx.stroke();
            ctx.shadowBlur = 0; ctx.shadowOffsetY = 0;
            ctx.fillStyle = '#1e3a8a'; ctx.font = 'bold 16.5px system-ui';
            ctx.textAlign = 'left'; ctx.textBaseline = 'middle';
            ctx.fillText(h.text, bx + 14, by + 20);
            ctx.fillStyle = '#334155'; ctx.font = '14px system-ui';
            lines.forEach(function (ln, i) { ctx.fillText(ln, bx + 14, by + 44 + i * 19); });
            ctx.restore();
        }
    }
    var APPARATUS_ROLES = [
        ['hexamethylenediamine', 'Monomer diamine H₂N–[CH₂]₆–NH₂ tan trong lớp nước: một trong hai monomer trùng ngưng tạo nylon-6,6 tại mặt phân cách.'],
        ['adipoyl chloride', 'Monomer ClOC–[CH₂]₄–COCl tan trong hexane (lớp trên): trùng ngưng với hexamethylenediamine tạo nylon-6,6 và HCl.'],
        ['ống cuốn sợi', 'Cuốn sợi nylon-6,6 vừa kéo lên để sợi không rối và quan sát được độ dài sợi tạo thành.'],
        ['găng tay và kính bảo hộ', 'Bảo vệ da và mắt khỏi adipoyl chloride, NaOH, hexane và khói/khí độc khi đốt mẫu polymer.'],
        ['mẫu tơ tằm', 'Protein thiên nhiên: đốt có mùi tóc cháy, cặn vo viên đen giòn — dấu hiệu nhận biết tơ tằm.'],
        ['mẫu tơ nylon', 'Polyamide tổng hợp: gặp lửa nóng chảy, co lại thành giọt rồi đông cứng — dấu hiệu nhận biết tơ nylon.'],
        ['mẫu sợi bông', 'Cellulose: cháy nhanh như giấy, mùi giấy cháy, tro xám mịn nhẹ — dấu hiệu nhận biết sợi bông.'],
        ['đĩa sứ hứng cặn', 'Hứng cặn/giọt nóng chảy khi đốt sợi, tránh rơi xuống bàn và để bóp thử cặn khi đã nguội.'],
        ['dây đồng sạch', 'Đầu vòng dây đồng nung sạch là thuốc thử Beilstein: mang chlorine từ mẫu PVC vào ngọn lửa tạo màu xanh lục.'],
        ['mẫu nhựa pvc', 'Poly(vinyl chloride) chứa khoảng 56,8% chlorine: mẫu cần nhận biết bằng màu xanh lục Beilstein.'],
        ['đĩa sứ đựng mẫu', 'Đựng mẫu PVC dự phòng và để dây đồng nóng nguội an toàn sau khi nung.'],
        ['kính bảo hộ', 'Bảo vệ mắt khỏi tia lửa, giọt nóng chảy và khí HCl khi thử mẫu PVC.'],
        ['súng lò xo', 'Bắn viên bi với vận tốc đầu v₀ gần như không đổi ở góc ném α chỉnh được, để khảo sát tầm xa theo góc ném.'],
        ['viên bi thép', 'Vật ném: chuyển động theo quỹ đạo parabol dưới tác dụng của trọng lực, in dấu điểm rơi lên giấy than.'],
        ['vòng chia độ', 'Đọc chính xác góc ném α / góc thả của con lắc theo độ, để đối chiếu với công thức tính toán.'],
        ['thước dây', 'Đo tầm xa từ điểm bắn tới dấu điểm rơi trên giấy than.'],
        ['ethanol tuyệt đối', 'Alcohol gần như không chứa nước: phản ứng với Na giải phóng H₂, chứng tỏ H của nhóm –OH linh động.'],
        ['glycerol', 'Polyalcohol có 3 nhóm –OH kề nhau: tạo phức xanh lam đậm với Cu(OH)₂ — thuốc thử nhận biết polyalcohol.'],
        ['cu(oh)₂', 'Kết tủa xanh nhạt tạo từ CuSO₄ + NaOH; tan trong glycerol/glucose tạo phức xanh lam, đun nóng với chất khử cho Cu₂O đỏ gạch.'],
        ['ống nhỏ giọt', 'Nhỏ từng giọt thuốc thử (glycerol, nước bromine…) vào ống nghiệm, kiểm soát lượng thêm vào.'],
        ['tinh thể iodine', 'I₂ rắn màu đen tím: thăng hoa thành hơi tím khi đun nhẹ, ngưng tụ lại thành tinh thể trên bề mặt lạnh.'],
        ['hơi iodine', 'Hơi I₂ màu tím đặc trưng, sinh ra do thăng hoa và ngưng tụ thẳng thành rắn trên kính lạnh.'],
        ['mặt kính đồng hồ', 'Đậy miệng cốc và chứa nước đá làm bề mặt lạnh để hơi iodine ngưng tụ thành tinh thể ở mặt dưới.'],
        ['benzene', 'Hydrocarbon thơm vòng bền: không cộng Br₂ khi không có xúc tác, nên không làm mất màu nước bromine.'],
        ['hex-1-ene', 'Alkene đối chứng có liên kết đôi C=C: cộng Br₂ làm mất màu nước bromine ngay, khác hẳn benzene.'],
        ['giá ống nghiệm', 'Giữ các ống nghiệm đứng thẳng, xếp cạnh nhau để so sánh hiện tượng giữa các ống.'],
        ['quả cân treo', 'Tạo lực kéo mg qua ròng rọc cho xe lăn; thay đổi m để khảo sát định luật II Newton.'],
        ['ròng rọc', 'Đổi hướng lực kéo từ phương ngang của xe sang phương thẳng đứng của quả cân treo, giảm ma sát cho dây nối.'],
        ['sợi treo', 'Treo quả nặng tạo con lắc đơn; chiều dài L của sợi quyết định độ cao thả h = L(1 − cosα).'],
        ['khay nước', 'Chứa lớp nước mỏng trong suốt để quan sát gợn sóng giao thoa từ phía trên.'],
        ['đầu rung', 'Hai đầu rung chạm mặt nước tạo hai nguồn sóng kết hợp cùng tần số S₁, S₂.'],
        ['cần rung', 'Truyền dao động từ máy phát tần số tới hai đầu rung, đảm bảo hai nguồn dao động cùng tần số, cùng pha.'],
        ['đèn chiếu', 'Chiếu sáng mặt nước để các gợn cực đại/cực tiểu hiện rõ khi quan sát.'],
        ['khung dây quay', 'Khung N vòng dây quay trong từ trường của nam châm: từ thông biến thiên sinh suất điện động xoay chiều.'],
        ['khung quay', 'Khung dây quay đều giữa hai cực nam châm: nơi suất điện động cảm ứng xoay chiều được tạo ra.'],
        ['tay quay', 'Quay khung dây bằng tay; quay càng nhanh suất điện động càng lớn, đèn càng sáng và nhấp nháy càng nhanh.'],
        ['vòng trượt', 'Hai vòng kim loại quay cùng trục khung dây, đưa dòng điện xoay chiều ra mạch ngoài mà dây không bị xoắn.'],
        ['chổi quét', 'Chổi than tỳ lên vòng trượt, lấy điện từ khung quay ra bóng đèn/mạch ngoài.'],
        ['bình thủy tinh kín', 'Chứa khí với thể tích cố định: đun nóng chỉ làm áp suất tăng, khảo sát quá trình đẳng tích p/T = hằng số.'],
        ['bình kín', 'Bình chứa khí thể tích không đổi, nối với áp kế để đo áp suất khi nhiệt độ thay đổi.'],
        ['chậu nước nóng', 'Truyền nhiệt đều cho bình khí qua lớp nước, giúp nhiệt độ khí ổn định và đo được bằng nhiệt kế.'],
        ['ống sinh hàn', 'Làm lạnh hơi chất lỏng bằng nước chảy trong áo ống: hơi ngưng tụ thành giọt chảy xuống bình hứng. Nước vào đầu dưới, ra đầu trên để áo nước luôn đầy.'],
        ['bình cầu đáy tròn', 'Chứa hỗn hợp cần chưng cất/đun hồi lưu; đáy tròn chịu nhiệt đều, cổ bình nối với nhiệt kế và ống sinh hàn.'],
        ['bình hứng', 'Hứng chất lỏng tinh khiết ngưng tụ từ ống sinh hàn chảy xuống.'],
        ['đá bọt', 'Tạo mầm sôi nhỏ đều, chống hiện tượng sôi bùng bắn chất lỏng ra ngoài.'],
        ['giá đỡ và kẹp', 'Giữ cố định bình cầu, ống sinh hàn đúng vị trí, tránh đổ vỡ khi đun.'],
        ['mô phỏng máy tính', 'Thay thế thí nghiệm thật nguy hiểm/không làm được ở trường, cho phép thay đổi thông số và quan sát kết quả an toàn.'],
        ['xúc xắc', 'Tượng trưng cho hạt nhân: mỗi lượt gieo, mặt quy ước xuất hiện nghĩa là hạt nhân đã phân rã.'],
        ['thuốc thử tollens', 'Chứa phức bạc [Ag(NH₃)₂]⁺: bị aldehyde (glucose) khử thành bạc kim loại bám thành ống — thuốc thử nhận biết nhóm –CHO.'],
        ['agno₃ trong nh₃', 'Thuốc thử Tollens: cung cấp Ag⁺ để glucose khử thành lớp bạc gương.'],
        ['phenolphtalein', 'Chất chỉ thị: không màu trong acid/trung tính, chuyển hồng trong base — báo điểm cuối chuẩn độ.'],
        ['quỳ tím', 'Chất chỉ thị: hóa đỏ trong acid, hóa xanh trong base, dùng nhận biết tính acid–base.'],
        ['giấy ph', 'Đổi màu theo pH, so với thang màu để ước lượng pH của dung dịch.'],
        ['máy đo ph', 'Đo chính xác pH của dung dịch bằng điện cực thủy tinh.'],
        ['nước vôi trong', 'Dung dịch Ca(OH)₂: hấp thụ CO₂ tạo kết tủa CaCO₃ làm đục — dùng nhận biết khí CO₂.'],
        ['nước bromine', 'Dung dịch Br₂ vàng cam: bị chất khử / liên kết bội làm mất màu — nhận biết SO₂, alkene, phenol.'],
        ['buret', 'Chứa và nhỏ từng giọt dung dịch chuẩn (NaOH), đọc chính xác thể tích đã dùng khi chuẩn độ.'],
        ['pipet', 'Lấy chính xác một thể tích dung dịch mẫu (25 mL) đưa vào bình tam giác.'],
        ['bình tam giác', 'Chứa dung dịch mẫu khi chuẩn độ, cổ hẹp giúp lắc đều mà không bắn dung dịch ra ngoài.'],
        ['bình định mức', 'Pha dung dịch tới đúng thể tích ghi trên bình nhờ vạch định mức ở cổ bình.'],
        ['bình điện phân', 'Chứa dung dịch điện phân và hai điện cực, nơi xảy ra phản ứng oxi hóa–khử ở hai cực.'],
        ['ống nghiệm chịu nhiệt', 'Chứa chất cần đun nóng mạnh (nhiệt phân, điều chế khí) mà không nứt vỡ.'],
        ['ống thủy tinh kín chứa no₂', 'Giữ khí NO₂ độc không thoát ra ngoài, quan sát màu khí thay đổi theo nhiệt độ.'],
        ['ống thủy tinh chứa khí', 'Chứa mẫu khí để quan sát hiện tượng (màu, phản ứng) một cách an toàn.'],
        ['ống cộng hưởng', 'Cột khí trong ống cộng hưởng với âm thoa khi chiều dài cột bằng bội lẻ của λ/4 — đo bước sóng âm.'],
        ['ống dẫn khí', 'Dẫn khí sinh ra từ ống nghiệm phản ứng sang bình thu / dung dịch nhận biết.'],
        ['ống nghiệm', 'Chứa lượng nhỏ hóa chất để thực hiện phản ứng và quan sát hiện tượng.'],
        ['đĩa petri', 'Chứa môi trường agar và mẫu vật phẳng, quan sát vùng màu quanh đinh sắt khi ăn mòn.'],
        ['chậu nước', 'Chứa nước để thu khí bằng cách đẩy nước hoặc làm môi trường phản ứng (Na + nước).'],
        ['nồi nước ấm', 'Giữ nhiệt độ ổn định khoảng 60 °C cho phản ứng tráng bạc xảy ra đều, lớp bạc bám đẹp.'],
        ['cốc nước đá', 'Làm lạnh nhanh, hạ nhiệt độ để dịch chuyển cân bằng / ngưng tụ hơi.'],
        ['cốc nước nóng', 'Cấp nhiệt gián tiếp (đun cách thủy), tránh đun trực tiếp gây cháy/nứt ống.'],
        ['cốc nước lạnh', 'Làm lạnh và ngưng tụ sản phẩm (ester) tách thành lớp nổi trên mặt nước.'],
        ['cốc znso₄', 'Chứa dung dịch ZnSO₄ — nửa pin anode, nơi lá Zn bị oxi hóa.'],
        ['cốc cuso₄', 'Chứa dung dịch CuSO₄ — nửa pin cathode, nơi Cu²⁺ bị khử thành Cu bám lên lá đồng.'],
        ['cốc thủy tinh', 'Chứa dung dịch/hóa chất, quan sát phản ứng; chịu nhiệt vừa, trong suốt dễ nhìn hiện tượng.'],
        ['bình chứa khí cl₂', 'Chứa sẵn khí chlorine độc để đưa giấy màu ẩm vào thử tính tẩy màu an toàn.'],
        ['bình chứa ch₄', 'Chứa khí methane làm nhiên liệu đốt cháy trong thí nghiệm.'],
        ['bình nước', 'Chứa nước làm môi trường / thu khí / làm lạnh tùy bước thí nghiệm.'],
        ['đèn cồn', 'Nguồn nhiệt đun nóng ống nghiệm, cốc phản ứng.'],
        ['bếp đun', 'Cấp nhiệt đun sôi / đun nóng hỗn hợp phản ứng.'],
        ['nguồn nhiệt', 'Cấp nhiệt cho hệ (đun nóng khí, nước) để khảo sát sự thay đổi theo nhiệt độ.'],
        ['tủ hút', 'Hút khí độc (NO₂, Cl₂, SO₂, NH₃, HCl đặc) ra khỏi phòng, bảo vệ người làm thí nghiệm.'],
        ['giá đỡ', 'Giữ cố định ống nghiệm, lò xo, con lắc… ở vị trí và độ cao cần thiết.'],
        ['kẹp gắp', 'Gắp mẩu chất rắn (Na, kim loại) an toàn, tránh tiếp xúc trực tiếp với tay.'],
        ['đũa thủy tinh', 'Khuấy trộn dung dịch, hoặc chấm dung dịch đưa lại gần nhau cho hơi gặp nhau.'],
        ['que đóm', 'Thử khí: bùng cháy trong O₂, cháy nổ nhỏ với H₂, tắt trong CO₂.'],
        ['cân', 'Cân chính xác khối lượng chất rắn cần lấy theo tính toán.'],
        ['nhiệt kế', 'Đo nhiệt độ của dung dịch / hệ trong quá trình thí nghiệm.'],
        ['nhiệt lượng kế', 'Cách nhiệt để đo nhiệt lượng trao đổi, tính nhiệt dung riêng / nhiệt nóng chảy.'],
        ['đồng hồ bấm giờ', 'Đo khoảng thời gian của quá trình (rơi, dao động, phản ứng) để tính đại lượng cần tìm.'],
        ['đồng hồ đo thời gian', 'Đo thời gian chuyển động chính xác, kết hợp cổng quang điện.'],
        ['đồng hồ', 'Theo dõi thời gian diễn ra quá trình / số lượt mô phỏng.'],
        ['cổng quang điện', 'Cảm biến ghi thời điểm vật đi qua, đo thời gian/vận tốc rất chính xác.'],
        ['thước đo góc', 'Đo góc lệch / góc giữa hai lực / góc khúc xạ.'],
        ['thước đo cánh tay đòn', 'Đo khoảng cách từ điểm tựa tới điểm đặt lực để tính moment.'],
        ['thước đo chiều cao', 'Đo độ cao thả vật / cột chất lỏng.'],
        ['thước đo thể tích', 'Đo thể tích chất lỏng/khí trong xi lanh hoặc ống đo.'],
        ['thước quang học', 'Đo vị trí vật, thấu kính, màn trên băng quang học để tính tiêu cự.'],
        ['thước thẳng', 'Đo chiều dài, độ dãn của lò xo, khoảng cách trên màn.'],
        ['thước đo', 'Đo độ dài/quãng đường trong thí nghiệm.'],
        ['thước', 'Đo chiều dài, khoảng cách, độ dãn phục vụ tính toán.'],
        ['lực kế', 'Đo độ lớn của lực kéo / lực đàn hồi / trọng lượng.'],
        ['ampe kế', 'Mắc nối tiếp để đo cường độ dòng điện qua mạch.'],
        ['vôn kế', 'Mắc song song để đo hiệu điện thế giữa hai điểm.'],
        ['điện kế / cảm biến điện tích', 'Phát hiện và đo điện tích/dòng điện rất nhỏ khi tụ phóng điện.'],
        ['điện kế nhạy', 'Phát hiện dòng điện cảm ứng rất nhỏ, kim lệch cho biết chiều dòng điện.'],
        ['điện kế', 'Phát hiện dòng điện nhỏ và chiều của nó qua độ lệch của kim.'],
        ['nguồn điện một chiều', 'Cấp điện áp một chiều ổn định cho mạch / bình điện phân.'],
        ['nguồn xoay chiều', 'Cấp điện áp xoay chiều cho mạch RLC / máy biến áp.'],
        ['nguồn laser', 'Phát chùm sáng đơn sắc, song song để tạo giao thoa Young rõ nét.'],
        ['nguồn sáng trắng', 'Phát ánh sáng trắng gồm nhiều màu để tán sắc qua lăng kính.'],
        ['nguồn sáng', 'Chiếu sáng vật / tạo chùm tia cho thí nghiệm quang học.'],
        ['đèn hơi sodium / hydrogen', 'Phát quang phổ vạch đặc trưng của nguyên tố để quan sát qua máy quang phổ.'],
        ['đèn uv', 'Phát tia tử ngoại có năng lượng đủ gây hiện tượng quang điện.'],
        ['nguồn', 'Cấp năng lượng điện cho mạch hoạt động.'],
        ['biến trở', 'Thay đổi điện trở để điều chỉnh cường độ dòng điện / điện áp trong mạch.'],
        ['hai điện trở', 'Hai điện trở mẫu mắc nối tiếp/song song để kiểm chứng công thức điện trở tương đương.'],
        ['điện trở', 'Cản trở dòng điện, là vật khảo sát định luật Ohm / công suất tỏa nhiệt.'],
        ['bóng đèn', 'Tải tiêu thụ điện: độ sáng cho biết công suất điện của mạch.'],
        ['tụ điện', 'Tích trữ điện tích và năng lượng điện trường; khảo sát điện dung Q = CU.'],
        ['cuộn cảm', 'Tạo cảm kháng trong mạch xoay chiều, cùng tụ điện gây cộng hưởng RLC.'],
        ['cuộn dây', 'Khi từ thông qua cuộn biến thiên sẽ xuất hiện suất điện động cảm ứng.'],
        ['máy biến áp', 'Biến đổi điện áp xoay chiều nhờ cảm ứng điện từ giữa hai cuộn dây.'],
        ['máy phát tần số', 'Tạo dao động điện có tần số điều chỉnh được để kích thích sóng / cộng hưởng.'],
        ['âm thoa', 'Phát âm có tần số xác định, kích thích cột khí trong ống cộng hưởng.'],
        ['điện cực graphite', 'Dẫn điện vào dung dịch điện phân mà không tham gia phản ứng (điện cực trơ).'],
        ['cầu muối', 'Nối hai nửa pin, cho ion di chuyển để mạch kín và giữ trung hòa điện tích.'],
        ['lá zn', 'Điện cực anode của pin Daniell: Zn bị oxi hóa thành Zn²⁺, giải phóng electron.'],
        ['lá cu', 'Điện cực cathode của pin Daniell: Cu²⁺ nhận electron bám thành Cu lên lá đồng.'],
        ['lá nhôm', 'Kim loại lưỡng tính: tan trong NaOH giải phóng khí H₂.'],
        ['đinh sắt', 'Nguồn Fe: bị Cu²⁺ oxi hóa (đồng bám lên) hoặc bị ăn mòn điện hóa trong môi trường muối.'],
        ['mảnh đồng', 'Kim loại Cu tham gia phản ứng oxi hóa–khử với HNO₃ đặc tạo khí NO₂.'],
        ['viên kẽm', 'Kim loại Zn phản ứng với acid giải phóng khí H₂.'],
        ['mẩu na nhỏ', 'Kim loại kiềm rất hoạt động: phản ứng mãnh liệt với nước tạo NaOH và H₂.'],
        ['miếng kim loại', 'Mẫu vật rắn để đo nhiệt dung riêng qua trao đổi nhiệt với nước.'],
        ['khối gỗ', 'Vật trượt trên mặt phẳng để đo lực ma sát trượt.'],
        ['quả cân', 'Tạo lực kéo/trọng lượng đã biết để khảo sát lò xo, đòn bẩy, ma sát.'],
        ['quả nặng', 'Vật treo tạo dao động / lực căng cho con lắc, lò xo.'],
        ['vật nặng', 'Tạo trọng lượng đã biết tác dụng lên hệ khảo sát.'],
        ['vật rơi', 'Vật thả rơi tự do để đo thời gian rơi và tính g.'],
        ['vật sáng', 'Vật phát/phản xạ ánh sáng đặt trước thấu kính để tạo ảnh.'],
        ['viên bi', 'Vật chuyển động ném ngang / lăn trên máng để khảo sát quỹ đạo.'],
        ['xe lăn', 'Chuyển động gần như không ma sát trên máng để khảo sát chuyển động thẳng, va chạm.'],
        ['máng khí', 'Tạo đệm khí nâng xe, giảm ma sát gần như bằng không cho chuyển động cơ học.'],
        ['máng cong', 'Định hướng viên bi lăn ra theo phương ngang với vận tốc ban đầu xác định.'],
        ['mặt phẳng nghiêng', 'Giảm lực cần kéo vật lên cao, khảo sát hiệu suất máy cơ đơn giản.'],
        ['mặt phẳng ngang', 'Bề mặt cho vật trượt để đo ma sát; phản lực cân bằng trọng lượng.'],
        ['thanh đòn bẩy', 'Thanh cứng quay quanh điểm tựa để khảo sát cân bằng moment lực.'],
        ['bảng lực', 'Mặt phẳng có thước đo góc để kéo hai lực đồng quy và dựng hợp lực.'],
        ['dây đàn hồi', 'Môi trường truyền sóng cơ, tạo sóng dừng khi kích thích đúng tần số.'],
        ['dây dẫn treo', 'Dây dẫn mang dòng điện treo trong từ trường, bị lực từ đẩy lệch.'],
        ['dây dẫn thẳng', 'Dòng điện chạy qua tạo từ trường xung quanh — khảo sát thí nghiệm Oersted.'],
        ['dây treo', 'Treo quả nặng tạo con lắc; chiều dài dây quyết định chu kì dao động.'],
        ['lò xo', 'Vật đàn hồi: độ dãn tỉ lệ lực kéo (Hooke) và tạo dao động điều hòa với vật nặng.'],
        ['nam châm chữ u', 'Tạo từ trường đều giữa hai cực để khảo sát lực từ lên dây dẫn.'],
        ['nam châm thẳng', 'Tạo từ trường; đưa lại gần cuộn dây làm biến thiên từ thông gây cảm ứng điện từ.'],
        ['kim nam châm', 'Chỉ hướng đường sức từ tại vị trí đặt, lệch đi khi có từ trường của dòng điện.'],
        ['thấu kính hội tụ', 'Hội tụ chùm tia song song tại tiêu điểm, tạo ảnh thật/ảo của vật sáng.'],
        ['lăng kính', 'Khúc xạ và tán sắc ánh sáng trắng thành dải màu cầu vồng.'],
        ['bản thủy tinh bán trụ', 'Cho tia sáng khúc xạ tại mặt phẳng, đo góc tới/góc khúc xạ kiểm chứng định luật khúc xạ.'],
        ['khe young', 'Hai khe hẹp tạo hai nguồn sáng kết hợp cho giao thoa ánh sáng.'],
        ['máy quang phổ', 'Tán sắc ánh sáng thành quang phổ để quan sát các vạch màu đặc trưng.'],
        ['tế bào quang điện', 'Cathode phát electron khi chiếu sáng thích hợp — nơi xảy ra hiện tượng quang điện.'],
        ['màn hứng', 'Hứng ảnh / vệt sáng / hệ vân giao thoa để quan sát và đo khoảng vân.'],
        ['màn', 'Hứng ảnh của vật qua thấu kính, dịch chuyển để tìm vị trí ảnh rõ nét.'],
        ['xi lanh', 'Chứa khí, pít-tông thay đổi thể tích để khảo sát định luật Boyle/Charles.'],
        ['pít-tông', 'Nén hoặc giãn khí trong xi lanh, thay đổi thể tích/áp suất của khí.'],
        ['áp kế', 'Đo áp suất khí trong xi lanh/bình kín.'],
        ['cầu thang', 'Độ cao leo đã biết để tính công và công suất của người chạy.'],
        ['giấy than', 'In dấu điểm chạm của viên bi lên giấy trắng khi ném ngang.'],
        ['giấy màu ẩm', 'Chất màu bị HClO (từ Cl₂ + H₂O) oxi hóa làm mất màu — chứng tỏ tính tẩy màu.'],
        ['nước cất', 'Dung môi tinh khiết pha dung dịch, không chứa ion lạ gây sai số.'],
        ['nước đá', 'Giữ nhiệt độ 0 °C / làm lạnh hệ, nguồn nhiệt nóng chảy trong thí nghiệm nhiệt.'],
        ['hồ tinh bột', 'Chứa amylose xoắn: giữ iodine tạo phức màu xanh tím đặc trưng.'],
        ['lòng trắng trứng', 'Chứa protein (albumin) có liên kết peptide cho phản ứng màu biuret.'],
        ['dầu ăn', 'Chất béo (ester của glycerol) bị xà phòng hóa bởi NaOH tạo xà phòng.'],
        ['đường saccharose', 'Carbohydrate bị H₂SO₄ đặc hút nước than hóa thành carbon đen.'],
        ['dung dịch glucose', 'Chất khử chứa nhóm aldehyde: khử Ag⁺ thành bạc kim loại (tráng gương).'],
        ['dung dịch iodine', 'Chứa I₂: tạo màu xanh tím với tinh bột, nhận biết tinh bột.'],
        ['dung dịch phenol', 'Phenol phản ứng thế với nước bromine tạo kết tủa trắng tribromophenol.'],
        ['dung dịch na₂s₂o₃', 'Chất phản ứng với HCl sinh lưu huỳnh kết tủa làm đục dung dịch — đo tốc độ phản ứng.'],
        ['dung dịch k₂cro₄', 'Chứa ion chromate CrO₄²⁻ màu vàng, chuyển thành dichromate da cam trong acid.'],
        ['dung dịch cuso₄', 'Chứa Cu²⁺ màu xanh lam: bị Fe đẩy thành Cu, hoặc bị điện phân thu đồng ở cathode.'],
        ['cuso₄ loãng', 'Cung cấp Cu²⁺ nhận electron ở cathode trong phản ứng biuret / điện phân.'],
        ['dung dịch nacl', 'Môi trường điện li chứa Cl⁻ thúc đẩy ăn mòn điện hóa của sắt.'],
        ['nacl bão hòa', 'Làm giảm độ tan của xà phòng, giúp xà phòng tách ra khỏi hỗn hợp (kết muối).'],
        ['k₃[fe(cn)₆]', 'Thuốc thử nhận biết Fe²⁺: tạo màu xanh đậm tại vùng sắt bị ăn mòn.'],
        ['dung dịch nh₃ đặc', 'Bốc hơi NH₃ gặp hơi HCl tạo khói trắng NH₄Cl.'],
        ['dung dịch nh₃', 'Tạo phức [Cu(NH₃)₄]²⁺ xanh lam đậm với Cu²⁺ khi dùng dư.'],
        ['dung dịch hcl và naoh loãng', 'Hai dung dịch mẫu acid/base để thử màu chất chỉ thị.'],
        ['dung dịch hcl các nồng độ', 'Các mẫu acid nồng độ khác nhau để đo pH và thấy pH phụ thuộc nồng độ.'],
        ['dung dịch hcl 1m', 'Acid phản ứng với Zn giải phóng khí H₂.'],
        ['hcl đặc', 'Bốc hơi HCl gặp NH₃ tạo khói trắng; acid mạnh ăn mòn.'],
        ['hcl loãng', 'Cung cấp H⁺ cho phản ứng: hòa tan kết tủa, dịch chuyển cân bằng, tạo khí.'],
        ['hno₃ đặc', 'Chất oxi hóa mạnh: oxi hóa Cu tạo khí NO₂ nâu đỏ.'],
        ['hno₃ loãng', 'Acid hóa môi trường, ngăn kết tủa Ag₂O/AgOH khi nhận biết ion halide.'],
        ['h₂so₄ đặc', 'Hút nước mạnh, xúc tác ester hóa và than hóa đường; chất oxi hóa khi nóng.'],
        ['dung dịch naoh', 'Base mạnh: trung hòa acid, xà phòng hóa, hòa tan Al, tạo môi trường kiềm.'],
        ['naoh loãng', 'Base loãng: dịch chuyển cân bằng chromate, tạo môi trường kiềm cho phản ứng màu.'],
        ['naoh', 'Base mạnh tham gia trung hòa / xà phòng hóa / tạo kết tủa hydroxide.'],
        ['acetic acid', 'Acid hữu cơ phản ứng ester hóa với ethanol tạo ethyl acetate mùi thơm.'],
        ['ethanol', 'Alcohol phản ứng ester hóa với acetic acid tạo ester.'],
        ['khí c₂h₂', 'Acetylene có H đầu mạch: tạo kết tủa vàng Ag₂C₂ với AgNO₃/NH₃.'],
        ['khí c₂h₄', 'Ethylene có liên kết đôi: cộng Br₂ làm mất màu nước bromine.'],
        ['khí so₂', 'Chất khử: khử Br₂ thành Br⁻ làm mất màu nước bromine.'],
        ['kmno₄', 'Chất oxi hóa bị nhiệt phân giải phóng khí oxygen.'],
        ['caco₃', 'Muối carbonate bị nhiệt phân thành CaO và khí CO₂.'],
        ['agno₃', 'Thuốc thử Ag⁺: tạo kết tủa AgCl/AgBr/AgI nhận biết ion halide.'],
        ['nabr', 'Dung dịch chứa Br⁻ để nhận biết bằng AgNO₃ (kết tủa vàng nhạt).'],
        ['nai', 'Dung dịch chứa I⁻ để nhận biết bằng AgNO₃ (kết tủa vàng đậm).'],
        ['màng ngăn', 'Ngăn Cl₂ ở anode gặp NaOH ở cathode trong điện phân NaCl, tránh tạo nước Javel làm giảm hiệu suất.'],
        ['bột al', 'Chất khử mạnh trong phản ứng nhiệt nhôm, khử oxide kim loại ở nhiệt độ cao.'],
        ['bột fe₂o₃', 'Oxide sắt bị nhôm khử thành sắt nóng chảy trong phản ứng nhiệt nhôm.'],
        ['dây magnesium mồi lửa', 'Cháy sáng tạo nhiệt độ cao ban đầu để khởi động phản ứng nhiệt nhôm.'],
        ['cát khô', 'Lót đáy chén, cách nhiệt và hứng sắt nóng chảy, tăng an toàn.'],
        ['lá kẽm', 'Anode hi sinh: bị ăn mòn thay cho sắt vì kẽm hoạt động hóa học mạnh hơn.'],
        ['panme', 'Đo chính xác đường kính dây dẫn (tới 0,01 mm) để tính tiết diện.'],
        ['dây hợp kim', 'Dây dẫn có điện trở suất cần đo; dài và mảnh để điện trở đủ lớn dễ đo.'],
        ['bể nước trong suốt', 'Chứa nước để quan sát tia sáng khúc xạ tại mặt phân cách.'],
        ['đầu dò màng cao su', 'Màng bị áp suất chất lỏng ép lõm, truyền áp suất tới ống chữ U.'],
        ['ống chữ u', 'Chênh lệch mực nước màu cho biết độ lớn áp suất chất lỏng ở đầu dò.'],
        ['cốc hứng nước tràn', 'Hứng phần nước bị vật chiếm chỗ tràn ra, kiểm chứng lực đẩy Archimedes.'],
        ['động cơ rung', 'Tạo ngoại lực tuần hoàn có tần số điều chỉnh được để khảo sát cộng hưởng.'],
        ['ống tia điện tử', 'Tạo chùm electron bay trong chân không để quan sát quỹ đạo trong từ trường.'],
    ];

    function apparatusItems(apparatus) {
        /* tách bằng dấu phẩy nhưng không tách trong ngoặc () [] */
        var parts = [], cur = '', depth = 0;
        String(apparatus || '').split('').forEach(function (ch) {
            if (ch === '(' || ch === '[') depth++;
            if (ch === ')' || ch === ']') depth = Math.max(0, depth - 1);
            if (ch === ',' && depth === 0) { parts.push(cur); cur = ''; }
            else cur += ch;
        });
        if (cur.trim()) parts.push(cur);
        return parts.map(function (s) { return s.trim().replace(/\.$/, ''); })
                    .filter(function (s) { return s.length > 0; });
    }
    function apparatusRole(name) {
        var low = name.toLowerCase();
        for (var i = 0; i < APPARATUS_ROLES.length; i++) {
            if (low.indexOf(APPARATUS_ROLES[i][0]) >= 0) return APPARATUS_ROLES[i][1];
        }
        /* tác dụng chung theo ngữ cảnh, không để trống */
        if (low.indexOf('dung dịch') >= 0) return 'Dung dịch chứa chất tham gia phản ứng / chất cần khảo sát trong thí nghiệm.';
        if (low.indexOf('khí') >= 0) return 'Chất khí tham gia phản ứng hoặc sản phẩm khí cần quan sát/nhận biết.';
        if (low.indexOf('cốc') >= 0 || low.indexOf('bình') >= 0) return 'Dụng cụ chứa hóa chất/dung dịch để thực hiện và quan sát phản ứng.';
        if (low.indexOf('ống') >= 0) return 'Dụng cụ chứa hoặc dẫn chất trong quá trình thí nghiệm.';
        if (low.indexOf('máy') >= 0) return 'Thiết bị đo/tạo tín hiệu phục vụ khảo sát đại lượng của thí nghiệm.';
        if (low.indexOf('dây') >= 0) return 'Dẫn điện / treo vật / truyền dao động tùy vai trò trong bố trí thí nghiệm.';
        return 'Dụng cụ/hóa chất cần thiết để bố trí và thực hiện thí nghiệm này.';
    }
    function apparatusRolesHtml(item) {
        var items = apparatusItems(item.apparatus);
        if (!items.length) return '';
        return '' +
            '<ul class="vlab-apparatus-list" style="margin:2px 0 10px 18px;padding:0;line-height:1.55">' +
            items.map(function (name) {
                var shown = name.charAt(0).toUpperCase() + name.slice(1);
                return '<li style="margin:3px 0"><b>' + shown + ':</b> ' + apparatusRole(name) + '</li>';
            }).join('') + '</ul>';
    }

    /* Mở một thí nghiệm: canvas animation + thanh trượt + chú thích bên cạnh.
       Animation tự hủy khi canvas bị gỡ khỏi DOM. */
    window.openLabCatalogItem = function (item, bodyEl) {
        if (!item || !bodyEl) return;
        var p = item.param;
        var variantBtns = (item.variants && item.variants.length)
            ? '<div class="vlab-variants" role="group" aria-label="Chọn hiện tượng" style="display:flex;flex-wrap:wrap;gap:8px;justify-content:center;padding:12px 12px 4px">' +
              item.variants.map(function (v, i) {
                  return '<button type="button" class="vlab-variant-btn" data-variant="' + v.id + '" style="' +
                      'border:2px solid #bfdbfe;background:#eff6ff;color:#1e3a8a;font-weight:800;border-radius:999px;' +
                      'padding:9px 16px;cursor:pointer;font-size:15px;transition:all .25s cubic-bezier(.22,1,.36,1)">' +
                      v.label + '</button>';
              }).join('') + '</div>'
            : '';
        bodyEl.innerHTML =
            '<div class="vlab-stage" style="flex-direction:column">' + variantBtns +
            '<canvas width="620" height="380" aria-label="Mô phỏng ' + item.name + '"></canvas>' +
            '<div style="padding:8px 12px;font-weight:700;color:#1d4ed8;font-size:15px;text-align:center">👆 Bấm vào các chấm xanh để xem tên và tác dụng của từng bộ phận</div></div>' +
            '<div class="vlab-controls">' +
                '<h3 class="vlab-item-title">' + (item.subject === 'Hóa học' ? '🧪 ' : '⚛️ ') + item.name +
                    ' <span class="vlab-cat-grade">Lớp ' + item.grade + ' · ' + item.subject + (item.chapter ? ' · ' + item.chapter : '') + '</span></h3>' +
                '<label>' + p.label + ': <span class="vlab-param-val">' + p.value + '</span> ' + p.unit + '</label>' +
                '<input type="range" class="vlab-param" min="' + p.min + '" max="' + p.max +
                    '" step="' + p.step + '" value="' + p.value + '">' +
                '<div class="vlab-result"></div>' +
                '<div class="vlab-annotation"><h3>📌 Chú thích thí nghiệm</h3>' +
                    '<details class="vlab-note-menu" open><summary>🧰 Dụng cụ &amp; tác dụng từng vật</summary>' +
                        '<p><b>Dụng cụ:</b> ' + item.apparatus + '</p>' + apparatusRolesHtml(item) + '</details>' +
                    '<details class="vlab-note-menu"><summary>📐 Nguyên tắc / công thức</summary>' +
                        '<p>' + item.principle + '</p></details>' +
                    '<details class="vlab-note-menu"><summary>👣 Các bước tiến hành</summary>' +
                        '<p>' + item.steps + '</p></details>' +
                    '<details class="vlab-note-menu"><summary>👀 Hiện tượng quan sát</summary>' +
                        '<p>' + item.observation + '</p></details>' +
                    '<details class="vlab-note-menu"><summary>⚠️ Lưu ý an toàn</summary>' +
                        '<p>' + item.safety + '</p></details>' +
                '</div>' +
            '</div>';
        if (window.vlabAnimateMenus) window.vlabAnimateMenus(bodyEl);
        var canvas = bodyEl.querySelector('canvas');
        vlabSelected = null; vlabHotspots = [];
        var variantId = item.variants && item.variants.length ? item.variants[0].id : null;
        var prevVariantId = variantId, variantAt = 0;
        function paintVariantBtns() {
            bodyEl.querySelectorAll('.vlab-variant-btn').forEach(function (b) {
                var on = b.dataset.variant === variantId;
                b.style.background = on ? 'linear-gradient(120deg,#1d4ed8,#0ea5e9)' : '#eff6ff';
                b.style.color = on ? '#fff' : '#1e3a8a';
                b.style.borderColor = on ? '#1d4ed8' : '#bfdbfe';
                b.style.boxShadow = on ? '0 6px 16px rgba(37,99,235,.35)' : 'none';
                b.style.transform = on ? 'scale(1.05)' : 'scale(1)';
                b.setAttribute('aria-pressed', on ? 'true' : 'false');
            });
        }
        bodyEl.querySelectorAll('.vlab-variant-btn').forEach(function (b) {
            b.addEventListener('click', function () {
                if (b.dataset.variant === variantId) return;
                prevVariantId = variantId;
                variantId = b.dataset.variant;
                variantAt = performance.now();
                paintVariantBtns();
                if (b.animate) b.animate(
                    [{ transform: 'scale(0.92)' }, { transform: 'scale(1.12)' }, { transform: 'scale(1.05)' }],
                    { duration: 380, easing: 'cubic-bezier(.22,1.2,.36,1)' });
                vlabSelected = null;
            });
        });
        paintVariantBtns();
        function canvasPos(e) {
            var r = canvas.getBoundingClientRect();
            var cx = (e.touches && e.touches[0] ? e.touches[0].clientX : e.clientX);
            var cy = (e.touches && e.touches[0] ? e.touches[0].clientY : e.clientY);
            return { x: (cx - r.left) * canvas.width / r.width, y: (cy - r.top) * canvas.height / r.height };
        }
        function nearestHotspot(pos) {
            var best = null, bd = 27;
            vlabHotspots.forEach(function (h) {
                var d = Math.hypot(h.x - pos.x, h.y - pos.y);
                if (d < bd) { bd = d; best = h; }
            });
            return best;
        }
        canvas.addEventListener('click', function (e) {
            var h = nearestHotspot(canvasPos(e));
            vlabSelected = (h && !(vlabSelected && vlabSelected.text === h.text)) ? { text: h.text, at: performance.now() } : null;
        });
        canvas.addEventListener('mousemove', function (e) {
            canvas.style.cursor = nearestHotspot(canvasPos(e)) ? 'pointer' : '';
        });
        var slider = bodyEl.querySelector('.vlab-param');
        var valEl = bodyEl.querySelector('.vlab-param-val');
        var resultEl = bodyEl.querySelector('.vlab-result');
        var value = parseFloat(p.value);
        function ratio() {
            return p.max > p.min ? (value - p.min) / (p.max - p.min) : 0.5;
        }
        function update() {
            valEl.textContent = String(value).replace('.', ',');
            resultEl.innerHTML = item.result(value);
        }
        slider.addEventListener('input', function () {
            value = parseFloat(slider.value);
            update();
            resultEl.classList.remove('pulse');
            void resultEl.offsetWidth;
            resultEl.classList.add('pulse');
            setTimeout(function () { resultEl.classList.remove('pulse'); }, 190);
        });
        update();
        var start = performance.now();
        (function loop() {
            if (!canvas.isConnected) return; /* canvas đã bị gỡ: dừng animation */
            var vk = variantAt ? Math.min(1, (performance.now() - variantAt) / 650) : 1;
            vk = 1 - Math.pow(1 - vk, 3); /* ease-out cho chuyển cảnh mượt */
            try {
                draw(canvas.getContext('2d'), canvas.width, canvas.height,
                     item.kind, (performance.now() - start) / 1000, ratio(), item.id,
                     variantId ? { id: variantId, prevId: prevVariantId, k: vk } : null);
            } catch (err) {
                /* Một cảnh lỗi không được giết vòng animation (hình đóng băng, bấm nút không đổi) */
                if (!loop._warned) { loop._warned = true; console.error('VLCM lab draw error:', item.id, err); }
            }
            requestAnimationFrame(loop);
        })();
    };
})();
