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
        {id:'hoa10-chi-thi',name:'Nhận biết acid – base bằng chất chỉ thị',subject:'Hóa học',grade:'10',kind:'color',apparatus:'Ống nghiệm, quỳ tím, phenolphtalein, dung dịch HCl và NaOH loãng.',principle:'Quỳ tím hóa đỏ trong acid, hóa xanh trong base; phenolphtalein hóa hồng trong base.',steps:'Nhỏ dung dịch vào ống nghiệm → thêm vài giọt chỉ thị → quan sát màu',observation:'Acid làm quỳ đỏ, base làm quỳ xanh và phenolphtalein hồng.',safety:'HCl, NaOH gây ăn mòn; đeo kính bảo hộ.',param:{label:'pH của dung dịch',min:0,max:14,step:1,value:7,unit:''},result:function(v){return `pH = ${v}: dung dịch <b>${v<7?'có tính acid':v>7?'có tính base':'trung tính'}</b>, quỳ tím ${v<7?'hóa đỏ':v>7?'hóa xanh':'không đổi màu'}.`;}},
        {id:'hoa10-zn-hcl',name:'Kẽm tác dụng với acid hydrochloric',subject:'Hóa học',grade:'10',kind:'bubbles',apparatus:'Ống nghiệm, viên kẽm, dung dịch HCl 1M, que đóm.',principle:'Zn + 2HCl → ZnCl₂ + H₂↑; 1 mol Zn tạo 1 mol H₂ (24,79 L ở đkc).',steps:'Cho Zn vào ống nghiệm → rót HCl → quan sát bọt khí → đưa que đóm đang cháy tới miệng ống',observation:'Bọt khí sủi mạnh, kẽm tan dần; khí H₂ cháy với tiếng nổ nhỏ.',safety:'H₂ dễ cháy nổ; không dùng lượng lớn, tránh xa ngọn lửa khi thu khí.',param:{label:'Khối lượng Zn',min:0.65,max:6.5,step:0.65,value:1.3,unit:'g'},result:function(v){return `${f(v)} g Zn tạo <b>${f(v/65*24.79)} L H₂</b> ở điều kiện chuẩn.`;}},
        {id:'hoa10-dieu-che-o2',name:'Điều chế oxygen từ KMnO₄',subject:'Hóa học',grade:'10',kind:'bubbles',apparatus:'Ống nghiệm chịu nhiệt, KMnO₄, đèn cồn, chậu nước, ống dẫn khí.',principle:'2KMnO₄ →(t°) K₂MnO₄ + MnO₂ + O₂↑; 2 mol KMnO₄ tạo 1 mol O₂.',steps:'Cho KMnO₄ vào ống nghiệm → đun nóng → thu khí bằng cách đẩy nước → thử bằng que đóm còn tàn đỏ',observation:'Khí không màu thoát ra; que đóm bùng cháy trở lại.',safety:'Ống nghiệm nóng gây bỏng; rút ống dẫn khỏi nước trước khi tắt đèn.',param:{label:'Khối lượng KMnO₄',min:1.58,max:15.8,step:1.58,value:3.16,unit:'g'},result:function(v){return `${f(v)} g KMnO₄ tạo <b>${f(v/158/2*24.79)} L O₂</b> ở điều kiện chuẩn.`;}},
        {id:'hoa10-nhan-biet-halide',name:'Nhận biết ion Cl⁻, Br⁻, I⁻ bằng AgNO₃',subject:'Hóa học',grade:'10',kind:'beaker',apparatus:'Ống nghiệm, dung dịch NaCl, NaBr, NaI, AgNO₃, HNO₃ loãng.',principle:'Ag⁺ + X⁻ → AgX↓: AgCl trắng, AgBr vàng nhạt, AgI vàng đậm.',steps:'Rót từng dung dịch muối vào ống nghiệm → nhỏ AgNO₃ → quan sát màu kết tủa',observation:'Kết tủa trắng (Cl⁻), vàng nhạt (Br⁻), vàng đậm (I⁻).',safety:'AgNO₃ làm đen da; tránh tiếp xúc trực tiếp.',param:{label:'Thể tích NaCl 0,1M',min:5,max:50,step:5,value:25,unit:'mL'},result:function(v){return `Kết tủa AgCl tạo thành: <b>${f(v/1000*0.1*143.5,3)} g</b>.`;}},
        {id:'hoa10-cl2-tay-mau',name:'Tính tẩy màu của nước chlorine',subject:'Hóa học',grade:'10',kind:'color',apparatus:'Bình chứa khí Cl₂, giấy màu ẩm, nước cất.',principle:'Cl₂ + H₂O ⇌ HCl + HClO; HClO có tính oxi hóa mạnh làm mất màu chất hữu cơ.',steps:'Đưa giấy màu ẩm vào bình Cl₂ → quan sát sau vài phút',observation:'Giấy màu nhạt dần rồi mất màu.',safety:'Cl₂ rất độc; chỉ làm trong tủ hút, lượng nhỏ.',param:{label:'Thời gian tiếp xúc',min:1,max:10,step:1,value:5,unit:'phút'},result:function(v){return `Sau ${v} phút, màu giấy <b>${v<3?'nhạt đi rõ rệt':'gần như mất hẳn'}</b> do HClO oxi hóa chất màu.`;}},
        {id:'hoa10-toc-do-nhiet-do',name:'Ảnh hưởng của nhiệt độ đến tốc độ phản ứng',subject:'Hóa học',grade:'10',kind:'beaker',apparatus:'Cốc thủy tinh, dung dịch Na₂S₂O₃, HCl loãng, nhiệt kế, đồng hồ bấm giờ.',principle:'Nhiệt độ tăng làm tăng số va chạm hiệu quả; thường tăng 10 °C tốc độ tăng khoảng 2–4 lần.',steps:'Trộn Na₂S₂O₃ với HCl ở các nhiệt độ khác nhau → bấm giờ đến khi dung dịch đục che mất dấu chữ thập',observation:'Nhiệt độ càng cao, dung dịch càng nhanh đục do lưu huỳnh kết tủa.',safety:'SO₂ sinh ra gây khó thở; làm nơi thoáng khí.',param:{label:'Nhiệt độ dung dịch',min:20,max:60,step:5,value:30,unit:'°C'},result:function(v){return `Ở ${v} °C, tốc độ phản ứng gấp khoảng <b>${f(Math.pow(2,(v-20)/10),1)} lần</b> so với 20 °C (quy tắc gần đúng).`;}},
        {id:'hoa10-can-bang-no2',name:'Cân bằng hóa học NO₂ ⇌ N₂O₄',subject:'Hóa học',grade:'10',kind:'gas',apparatus:'Ống thủy tinh kín chứa NO₂, cốc nước đá, cốc nước nóng.',principle:'2NO₂ (nâu đỏ) ⇌ N₂O₄ (không màu); phản ứng thuận tỏa nhiệt nên làm lạnh cân bằng chuyển dịch sang phải.',steps:'Ngâm ống vào nước đá → quan sát màu → ngâm vào nước nóng → quan sát lại',observation:'Lạnh: màu nâu nhạt dần; nóng: màu nâu đậm trở lại.',safety:'NO₂ độc; ống phải kín, không mở nắp.',param:{label:'Nhiệt độ ống khí',min:0,max:80,step:10,value:20,unit:'°C'},result:function(v){return `Ở ${v} °C màu nâu <b>${v<20?'rất nhạt (nhiều N₂O₄)':v>50?'đậm (nhiều NO₂)':'trung bình'}</b>.`;}},
        {id:'hoa11-ph',name:'Đo pH của dung dịch acid mạnh',subject:'Hóa học',grade:'11',kind:'color',apparatus:'Máy đo pH hoặc giấy pH, dung dịch HCl các nồng độ.',principle:'pH = −log[H⁺]; pha loãng 10 lần thì pH tăng 1 đơn vị.',steps:'Nhúng giấy pH / điện cực vào dung dịch → đọc giá trị → pha loãng và đo lại',observation:'Nồng độ acid càng nhỏ, pH càng gần 7.',safety:'Rửa điện cực bằng nước cất sau mỗi lần đo.',param:{label:'Nồng độ HCl',min:0.001,max:0.1,step:0.001,value:0.01,unit:'mol/L'},result:function(v){return `pH = −log(${v}) = <b>${f(-Math.log10(v))}</b>.`;}},
        {id:'hoa11-chuan-do',name:'Chuẩn độ HCl bằng NaOH',subject:'Hóa học',grade:'11',kind:'beaker',apparatus:'Buret, bình tam giác, pipet 25 mL, phenolphtalein.',principle:'Tại điểm tương đương n(HCl) = n(NaOH); phenolphtalein chuyển hồng nhạt.',steps:'Pipet 25 mL HCl vào bình tam giác → thêm chỉ thị → nhỏ NaOH từ buret, lắc đều → dừng khi hồng nhạt bền',observation:'Dung dịch từ không màu chuyển hồng nhạt tại điểm cuối.',safety:'Đọc buret ngang tầm mắt; gần điểm cuối nhỏ từng giọt.',param:{label:'Thể tích NaOH 0,1M đã dùng',min:0,max:50,step:0.5,value:25,unit:'mL'},result:function(v){return `Nồng độ HCl tính được: <b>${f(v*0.1/25,3)} mol/L</b> (25 mL mẫu).`;}},
        {id:'hoa11-nh3-hcl',name:'Ammonia tác dụng với hydrogen chloride',subject:'Hóa học',grade:'11',kind:'bubbles',apparatus:'Hai đũa thủy tinh, dung dịch NH₃ đặc, HCl đặc.',principle:'NH₃ + HCl → NH₄Cl; khói trắng là các hạt muối NH₄Cl rất nhỏ.',steps:'Nhúng hai đũa vào hai dung dịch → đưa lại gần nhau (không chạm) → quan sát',observation:'Khói trắng xuất hiện giữa hai đầu đũa.',safety:'NH₃ và HCl đặc bốc khói gây kích ứng; làm trong tủ hút.',param:{label:'Khoảng cách hai đũa',min:1,max:10,step:1,value:3,unit:'cm'},result:function(v){return `Ở khoảng cách ${v} cm, khói trắng NH₄Cl <b>${v<=5?'xuất hiện rõ':'khó quan sát, cần đưa gần hơn'}</b>.`;}},
        {id:'hoa11-hno3-cu',name:'Đồng tác dụng với nitric acid đặc',subject:'Hóa học',grade:'11',kind:'bubbles',apparatus:'Ống nghiệm, mảnh đồng, HNO₃ đặc, tủ hút.',principle:'Cu + 4HNO₃(đặc) → Cu(NO₃)₂ + 2NO₂↑ + 2H₂O.',steps:'Cho đồng vào ống nghiệm → rót HNO₃ đặc trong tủ hút → quan sát khí và màu dung dịch',observation:'Khí nâu đỏ NO₂ thoát ra, dung dịch chuyển xanh lam.',safety:'NO₂ rất độc; bắt buộc làm trong tủ hút.',param:{label:'Khối lượng Cu',min:0.64,max:6.4,step:0.64,value:1.28,unit:'g'},result:function(v){return `${f(v)} g Cu tạo <b>${f(v/64*2*24.79)} L NO₂</b> ở điều kiện chuẩn.`;}},
        {id:'hoa11-h2so4-duong',name:'Sulfuric acid đặc với đường',subject:'Hóa học',grade:'11',kind:'flame',apparatus:'Cốc thủy tinh, đường saccharose, H₂SO₄ đặc.',principle:'H₂SO₄ đặc hút nước mạnh, than hóa đường; một phần C bị oxi hóa tạo CO₂, SO₂ làm khối than phồng lên.',steps:'Cho đường vào cốc → rót H₂SO₄ đặc → quan sát',observation:'Đường chuyển đen, khối than phồng xốp dâng lên, tỏa nhiều nhiệt.',safety:'H₂SO₄ đặc cực kì ăn mòn; đeo kính, găng tay, không chạm vào cốc nóng.',param:{label:'Khối lượng đường',min:5,max:50,step:5,value:20,unit:'g'},result:function(v){return `${f(v)} g saccharose chứa khoảng <b>${f(v*144/342,1)} g carbon</b> bị than hóa.`;}},
        {id:'hoa11-so2-tay-mau',name:'Sulfur dioxide làm mất màu nước bromine',subject:'Hóa học',grade:'11',kind:'color',apparatus:'Ống nghiệm, nước bromine, khí SO₂.',principle:'SO₂ + Br₂ + 2H₂O → H₂SO₄ + 2HBr; SO₂ thể hiện tính khử.',steps:'Sục SO₂ vào nước bromine → quan sát màu',observation:'Nước bromine từ vàng cam mất màu dần.',safety:'SO₂, Br₂ độc và ăn mòn; làm trong tủ hút.',param:{label:'Thể tích nước Br₂ 0,01M',min:10,max:100,step:10,value:50,unit:'mL'},result:function(v){return `Cần <b>${f(v/1000*0.01*24.79*1000,1)} mL SO₂</b> ở đkc để làm mất màu hoàn toàn.`;}},
        {id:'hoa11-co2-voi',name:'Carbon dioxide với nước vôi trong',subject:'Hóa học',grade:'11',kind:'beaker',apparatus:'Ống nghiệm, nước vôi trong Ca(OH)₂, ống dẫn khí CO₂.',principle:'CO₂ + Ca(OH)₂ → CaCO₃↓ + H₂O; dư CO₂ kết tủa tan thành Ca(HCO₃)₂.',steps:'Sục CO₂ từ từ vào nước vôi → quan sát đục → sục tiếp dư → quan sát trong lại',observation:'Nước vôi đục trắng, sục CO₂ dư thì trong trở lại.',safety:'Không sục quá mạnh làm bắn dung dịch kiềm.',param:{label:'Thể tích CO₂ (đkc)',min:0.1,max:2,step:0.1,value:0.5,unit:'L'},result:function(v){return `Lượng CaCO₃ tối đa tạo thành: <b>${f(v/24.79*100)} g</b> (nếu Ca(OH)₂ dư).`;}},
        {id:'hoa11-methane-chay',name:'Đốt cháy methane',subject:'Hóa học',grade:'11',kind:'flame',apparatus:'Bình chứa CH₄, que đóm, nước vôi trong.',principle:'CH₄ + 2O₂ → CO₂ + 2H₂O; sản phẩm làm đục nước vôi.',steps:'Đốt khí CH₄ ở đầu ống dẫn → úp cốc lạnh phía trên ngọn lửa → dẫn khí vào nước vôi',observation:'Ngọn lửa xanh nhạt, cốc đọng hơi nước, nước vôi đục.',safety:'CH₄ dễ cháy nổ khi trộn với không khí; kiểm tra rò rỉ.',param:{label:'Thể tích CH₄ (đkc)',min:0.5,max:5,step:0.5,value:1,unit:'L'},result:function(v){return `Đốt ${f(v,1)} L CH₄ cần <b>${f(v*2,1)} L O₂</b> và tạo ${f(v,1)} L CO₂ (cùng điều kiện).`;}},
        {id:'hoa11-ethene-br2',name:'Ethylene làm mất màu nước bromine',subject:'Hóa học',grade:'11',kind:'color',apparatus:'Ống nghiệm, nước bromine, khí C₂H₄.',principle:'C₂H₄ + Br₂ → C₂H₄Br₂ (phản ứng cộng vào liên kết đôi).',steps:'Sục C₂H₄ vào nước bromine → lắc nhẹ → quan sát',observation:'Nước bromine mất màu vàng cam.',safety:'Br₂ ăn mòn, độc; tránh hít hơi bromine.',param:{label:'Thể tích C₂H₄ (đkc)',min:0.1,max:1,step:0.1,value:0.25,unit:'L'},result:function(v){return `${f(v)} L C₂H₄ phản ứng vừa đủ với <b>${f(v/24.79*160)} g Br₂</b>.`;}},
        {id:'hoa11-ethyne-agno3',name:'Acetylene với AgNO₃/NH₃',subject:'Hóa học',grade:'11',kind:'beaker',apparatus:'Ống nghiệm, khí C₂H₂, dung dịch AgNO₃ trong NH₃.',principle:'C₂H₂ + 2AgNO₃ + 2NH₃ → Ag₂C₂↓ + 2NH₄NO₃ (alk-1-yne có phản ứng thế H đầu mạch).',steps:'Sục C₂H₂ vào dung dịch thuốc thử → quan sát kết tủa',observation:'Kết tủa vàng nhạt Ag₂C₂ xuất hiện.',safety:'Ag₂C₂ khô dễ nổ; hủy bằng acid loãng sau thí nghiệm, không để khô.',param:{label:'Thể tích C₂H₂ (đkc)',min:0.1,max:1,step:0.1,value:0.5,unit:'L'},result:function(v){return `Kết tủa Ag₂C₂ tạo thành: <b>${f(v/24.79*240)} g</b>.`;}},
        {id:'hoa11-phenol-br2',name:'Phenol tác dụng với nước bromine',subject:'Hóa học',grade:'11',kind:'beaker',apparatus:'Ống nghiệm, dung dịch phenol, nước bromine.',principle:'C₆H₅OH + 3Br₂ → C₆H₂Br₃OH↓ + 3HBr (thế vào vòng thơm hoạt hóa mạnh).',steps:'Nhỏ nước bromine vào dung dịch phenol → lắc → quan sát',observation:'Kết tủa trắng 2,4,6-tribromophenol xuất hiện.',safety:'Phenol độc, gây bỏng da; đeo găng tay.',param:{label:'Khối lượng phenol',min:0.47,max:4.7,step:0.47,value:0.94,unit:'g'},result:function(v){return `${f(v)} g phenol cần <b>${f(v/94*3*160)} g Br₂</b> và tạo ${f(v/94*331)} g kết tủa.`;}},
        {id:'hoa11-ester-hoa',name:'Phản ứng ester hóa',subject:'Hóa học',grade:'11',kind:'flame',apparatus:'Ống nghiệm, ethanol, acetic acid, H₂SO₄ đặc, đèn cồn, cốc nước lạnh.',principle:'CH₃COOH + C₂H₅OH ⇌ CH₃COOC₂H₅ + H₂O (xúc tác H₂SO₄ đặc, đun nóng).',steps:'Trộn acid + alcohol + vài giọt H₂SO₄ đặc → đun cách thủy → rót vào nước lạnh',observation:'Lớp chất lỏng nhẹ nổi trên mặt nước, mùi thơm trái cây.',safety:'H₂SO₄ đặc ăn mòn; đun cách thủy, không đun trực tiếp.',param:{label:'Thể tích ethanol',min:2,max:20,step:2,value:10,unit:'mL'},result:function(v){return `${v} mL ethanol (≈${f(v*0.789/46,3)} mol) tạo tối đa <b>${f(v*0.789/46*88,1)} g ethyl acetate</b> nếu hiệu suất 100%.`;}},
        {id:'hoa12-xa-phong',name:'Xà phòng hóa chất béo',subject:'Hóa học',grade:'12',kind:'beaker',apparatus:'Cốc thủy tinh, dầu ăn, dung dịch NaOH, bếp đun, NaCl bão hòa.',principle:'Chất béo + 3NaOH → glycerol + 3 muối sodium của acid béo (xà phòng).',steps:'Đun dầu với NaOH, khuấy đều → thêm NaCl bão hòa → lọc lấy xà phòng',observation:'Hỗn hợp sánh lại; xà phòng tách thành lớp rắn nổi lên.',safety:'NaOH nóng gây bỏng; khuấy tránh bắn.',param:{label:'Khối lượng dầu (tristearin)',min:8.9,max:89,step:8.9,value:17.8,unit:'g'},result:function(v){return `${f(v,1)} g tristearin cần <b>${f(v/890*3*40)} g NaOH</b> để xà phòng hóa hoàn toàn.`;}},
        {id:'hoa12-trang-bac',name:'Glucose tráng bạc (Tollens)',subject:'Hóa học',grade:'12',kind:'crystal',apparatus:'Ống nghiệm sạch, dung dịch glucose, thuốc thử Tollens, nồi nước ấm.',principle:'Aldehyde trong glucose khử Ag⁺ thành Ag kim loại bám thành ống nghiệm.',steps:'Trộn glucose với thuốc thử Tollens → ngâm nước ấm 60 °C → quan sát thành ống',observation:'Lớp bạc sáng bóng bám đều thành ống nghiệm.',safety:'Thuốc thử Tollens để lâu dễ nổ; pha mới và hủy ngay sau dùng.',param:{label:'Khối lượng glucose',min:0.9,max:9,step:0.9,value:1.8,unit:'g'},result:function(v){return `${f(v,1)} g glucose tạo tối đa <b>${f(v/180*2*108)} g Ag</b>.`;}},
        {id:'hoa12-tinh-bot-iot',name:'Tinh bột với iodine',subject:'Hóa học',grade:'12',kind:'color',apparatus:'Ống nghiệm, hồ tinh bột, dung dịch iodine, đèn cồn.',principle:'Iodine chui vào xoắn amylose tạo phức màu xanh tím; đun nóng phức bị phá vỡ.',steps:'Nhỏ iodine vào hồ tinh bột → quan sát → đun nóng → để nguội',observation:'Xanh tím đậm; đun nóng mất màu, nguội màu trở lại.',safety:'Cẩn thận ống nghiệm nóng.',param:{label:'Nồng độ hồ tinh bột',min:0.1,max:2,step:0.1,value:1,unit:'g/100mL'},result:function(v){return `Ở nồng độ ${f(v,1)} g/100 mL, màu xanh tím <b>${v<0.3?'nhạt':'đậm và rõ'}</b>.`;}},
        {id:'hoa12-biuret',name:'Nhận biết protein bằng phản ứng biuret',subject:'Hóa học',grade:'12',kind:'color',apparatus:'Ống nghiệm, lòng trắng trứng, NaOH, CuSO₄ loãng.',principle:'Liên kết peptide tạo phức với Cu²⁺ trong môi trường kiềm cho màu tím.',steps:'Thêm NaOH vào dung dịch protein → nhỏ vài giọt CuSO₄ → lắc nhẹ',observation:'Dung dịch chuyển màu tím đặc trưng.',safety:'NaOH ăn mòn; không nhỏ thừa CuSO₄ gây màu xanh che mất màu tím.',param:{label:'Thể tích lòng trắng trứng',min:1,max:10,step:1,value:5,unit:'mL'},result:function(v){return `${v} mL lòng trắng trứng chứa khoảng <b>${f(v*0.11,2)} g protein</b> cho phản ứng màu tím.`;}},
        {id:'hoa12-na-nuoc',name:'Sodium tác dụng với nước',subject:'Hóa học',grade:'12',kind:'bubbles',apparatus:'Chậu nước, mẩu Na nhỏ, phenolphtalein, kẹp gắp.',principle:'2Na + 2H₂O → 2NaOH + H₂↑; phản ứng tỏa nhiệt mạnh.',steps:'Thả mẩu Na nhỏ vào chậu nước có phenolphtalein → quan sát',observation:'Na nóng chảy thành giọt tròn chạy trên mặt nước, sủi bọt, nước hóa hồng.',safety:'Na phản ứng dữ dội, dễ cháy; chỉ dùng mẩu rất nhỏ, đeo kính bảo hộ.',param:{label:'Khối lượng Na',min:0.23,max:2.3,step:0.23,value:0.46,unit:'g'},result:function(v){return `${f(v)} g Na tạo <b>${f(v/23/2*24.79)} L H₂</b> ở đkc và ${f(v/23*40)} g NaOH.`;}},
        {id:'hoa12-al-naoh',name:'Nhôm tác dụng với dung dịch NaOH',subject:'Hóa học',grade:'12',kind:'bubbles',apparatus:'Ống nghiệm, lá nhôm, dung dịch NaOH.',principle:'2Al + 2NaOH + 2H₂O → 2NaAlO₂ + 3H₂↑ (Al là kim loại lưỡng tính).',steps:'Cho lá Al vào NaOH → quan sát bọt khí và lá nhôm tan dần',observation:'Bọt khí H₂ thoát ra, nhôm tan tạo dung dịch trong.',safety:'H₂ dễ cháy; NaOH ăn mòn.',param:{label:'Khối lượng Al',min:0.27,max:2.7,step:0.27,value:0.54,unit:'g'},result:function(v){return `${f(v)} g Al tạo <b>${f(v/27*1.5*24.79)} L H₂</b> ở điều kiện chuẩn.`;}},
        {id:'hoa12-fe-cuso4',name:'Sắt đẩy đồng khỏi dung dịch CuSO₄',subject:'Hóa học',grade:'12',kind:'crystal',apparatus:'Cốc thủy tinh, đinh sắt sạch, dung dịch CuSO₄.',principle:'Fe + CuSO₄ → FeSO₄ + Cu; Fe hoạt động hóa học mạnh hơn Cu.',steps:'Ngâm đinh sắt vào CuSO₄ → quan sát sau 10–15 phút',observation:'Lớp đồng đỏ bám trên đinh, màu xanh lam của dung dịch nhạt dần.',safety:'Rửa tay sau thí nghiệm; muối đồng độc với thủy sinh.',param:{label:'Khối lượng Fe phản ứng',min:0.56,max:5.6,step:0.56,value:1.12,unit:'g'},result:function(v){return `${f(v)} g Fe đẩy ra <b>${f(v/56*64)} g Cu</b>.`;}},
        {id:'hoa12-dien-phan-cuso4',name:'Điện phân dung dịch CuSO₄',subject:'Hóa học',grade:'12',kind:'electrolysis',apparatus:'Bình điện phân, điện cực graphite, nguồn điện một chiều, dung dịch CuSO₄.',principle:'Cathode: Cu²⁺ + 2e⁻ → Cu; anode: 2H₂O → O₂ + 4H⁺ + 4e⁻.',steps:'Lắp mạch điện phân → đóng điện → quan sát hai điện cực',observation:'Đồng đỏ bám ở cathode, bọt khí O₂ ở anode, màu xanh nhạt dần.',safety:'Không để hai điện cực chạm nhau gây chập mạch.',param:{label:'Cường độ dòng điện',min:0.5,max:5,step:0.5,value:2,unit:'A'},result:function(v){return `Điện phân 30 phút với I = ${f(v,1)} A thu được <b>${f(v*1800/(2*96500)*64)} g Cu</b> (định luật Faraday).`;}},
        {id:'hoa12-pin-zn-cu',name:'Pin điện hóa Zn – Cu (Daniell)',subject:'Hóa học',grade:'12',kind:'circuit',apparatus:'Cốc ZnSO₄, cốc CuSO₄, lá Zn, lá Cu, cầu muối, vôn kế.',principle:'Zn bị oxi hóa ở anode, Cu²⁺ bị khử ở cathode; E°pin ≈ 1,10 V.',steps:'Nhúng lá Zn vào ZnSO₄, lá Cu vào CuSO₄ → nối cầu muối → đo hiệu điện thế',observation:'Vôn kế chỉ khoảng 1,1 V; lá Zn mòn dần, Cu bám thêm lên lá Cu.',safety:'Tránh đổ dung dịch muối kim loại ra môi trường.',param:{label:'Số pin mắc nối tiếp',min:1,max:5,step:1,value:1,unit:'pin'},result:function(v){return `${v} pin Daniell mắc nối tiếp cho hiệu điện thế khoảng <b>${f(v*1.1)} V</b>.`;}},
        {id:'hoa12-phuc-cu-nh3',name:'Tạo phức tetraamminecopper(II)',subject:'Hóa học',grade:'12',kind:'color',apparatus:'Ống nghiệm, dung dịch CuSO₄, dung dịch NH₃.',principle:'Cu²⁺ + 4NH₃ → [Cu(NH₃)₄]²⁺ màu xanh lam đậm; ít NH₃ tạo kết tủa Cu(OH)₂ trước.',steps:'Nhỏ NH₃ từ từ vào CuSO₄ → quan sát kết tủa → nhỏ dư NH₃',observation:'Kết tủa xanh nhạt xuất hiện rồi tan thành dung dịch xanh lam đậm.',safety:'NH₃ bốc hơi kích ứng; làm nơi thoáng khí.',param:{label:'Thể tích NH₃ 1M (cho 25 mL CuSO₄ 0,1M)',min:0,max:20,step:1,value:10,unit:'mL'},result:function(v){return `Cần tối thiểu <b>10 mL NH₃ 1M</b> để tạo phức hoàn toàn; bạn đang dùng ${v} mL → ${v<10?'chưa đủ, còn kết tủa':'đủ/dư, dung dịch xanh lam đậm'}.`;}},
        {id:'hoa12-cromat',name:'Cân bằng chromate – dichromate',subject:'Hóa học',grade:'12',kind:'color',apparatus:'Ống nghiệm, dung dịch K₂CrO₄, HCl loãng, NaOH loãng.',principle:'2CrO₄²⁻ (vàng) + 2H⁺ ⇌ Cr₂O₇²⁻ (da cam) + H₂O.',steps:'Nhỏ acid vào dung dịch chromate → quan sát → nhỏ base trở lại',observation:'Acid: vàng → da cam; base: da cam → vàng.',safety:'Hợp chất Cr(VI) độc, gây ung thư; đeo găng tay, thu gom chất thải riêng.',param:{label:'pH dung dịch',min:1,max:13,step:1,value:7,unit:''},result:function(v){return `Ở pH = ${v}, dung dịch chủ yếu chứa <b>${v<6?'Cr₂O₇²⁻ màu da cam':'CrO₄²⁻ màu vàng'}</b>.`;}},
        {id:'hoa12-an-mon',name:'Ăn mòn điện hóa của sắt',subject:'Hóa học',grade:'12',kind:'beaker',apparatus:'Đĩa petri, đinh sắt, dung dịch NaCl, K₃[Fe(CN)₆], phenolphtalein.',principle:'Fe bị oxi hóa thành Fe²⁺ ở anode; O₂ bị khử tạo OH⁻ ở cathode trong môi trường điện li.',steps:'Đặt đinh sắt trong agar chứa NaCl + chất chỉ thị → quan sát sau vài phút',observation:'Vùng xanh đậm (Fe²⁺) quanh thân đinh, vùng hồng (OH⁻) ở đầu/mũi đinh.',safety:'Rửa tay sau khi tiếp xúc muối sắt.',param:{label:'Nồng độ NaCl',min:0.1,max:3,step:0.1,value:1,unit:'%'},result:function(v){return `Nồng độ NaCl ${f(v,1)}%: ăn mòn <b>${v<0.5?'chậm':v<2?'rõ rệt':'rất nhanh'}</b> do độ dẫn điện của môi trường tăng.`;}},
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
        {id:'li11-mac-noi-tiep',name:'Điện trở mắc nối tiếp và song song',subject:'Vật lí',grade:'11',kind:'circuit',apparatus:'Hai điện trở 10 Ω và 20 Ω, nguồn, ampe kế, vôn kế.',principle:'Nối tiếp: R = R₁+R₂; song song: 1/R = 1/R₁+1/R₂.',steps:'Mắc nối tiếp đo R tương đương → mắc song song đo lại → so sánh lí thuyết',observation:'Nối tiếp điện trở lớn hơn từng cái; song song nhỏ hơn điện trở nhỏ nhất.',safety:'Kiểm tra mạch trước khi đóng điện.',param:{label:'Hiệu điện thế nguồn',min:2,max:12,step:1,value:6,unit:'V'},result:function(v){return `Nối tiếp: I = <b>${f(v/30,3)} A</b>; song song: I = <b>${f(v/(20/3),3)} A</b> (R₁=10 Ω, R₂=20 Ω).`;}},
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
        {id:'li12-quang-pho',name:'Quang phổ vạch của nguyên tố',subject:'Vật lí',grade:'12',kind:'lens',apparatus:'Đèn hơi sodium / hydrogen, máy quang phổ, lăng kính.',principle:'Mỗi nguyên tố phát quang phổ vạch đặc trưng riêng (Na: vạch vàng 589 nm).',steps:'Đốt muối kim loại / bật đèn hơi → quan sát vạch màu qua máy quang phổ',observation:'Các vạch màu rời rạc trên nền tối, vị trí đặc trưng cho nguyên tố.',safety:'Không nhìn lâu vào đèn sáng mạnh.',param:{label:'Bước sóng vạch sáng',min:400,max:700,step:10,value:589,unit:'nm'},result:function(v){return `Vạch ${v} nm thuộc vùng <b>${v<450?'tím–lam':v<520?'lam–lục':v<600?'vàng–cam':'đỏ'}</b> của quang phổ nhìn thấy.`;}}
    ];

    function noAccent(s) {
        return String(s).toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/đ/g, 'd');
    }

    /* Lưới nút thí nghiệm nhóm theo môn; bấm nút gọi onOpen(item).
       data-name chứa tên thường + không dấu để lọc tìm kiếm. */
    window.renderLabCatalog = function (container, onOpen) {
        if (!container) return;
        container.innerHTML = '';
        ['Hóa học', 'Vật lí'].forEach(function (subject) {
            var list = window.VLCM_LAB_CATALOG.filter(function (it) { return it.subject === subject; });
            if (!list.length) return;
            var h = document.createElement('h3');
            h.className = 'vlab-cat-heading';
            h.textContent = (subject === 'Hóa học' ? '🧪 ' : '⚛️ ') + 'Thí nghiệm ' + subject + ' (' + list.length + ')';
            container.appendChild(h);
            var grid = document.createElement('div');
            grid.className = 'vlab-cat-grid';
            list.forEach(function (it) {
                var b = document.createElement('button');
                b.type = 'button';
                b.className = 'vlab-cat-item';
                b.dataset.name = it.name.toLowerCase() + ' ' + noAccent(it.name) + ' lop ' + it.grade + ' ' + noAccent(subject);
                b.innerHTML = '<span class="vlab-cat-name"></span><span class="vlab-cat-grade">Lớp ' + it.grade + '</span>';
                b.querySelector('.vlab-cat-name').textContent = it.name;
                b.addEventListener('click', function () { if (onOpen) onOpen(it); });
                grid.appendChild(b);
            });
            container.appendChild(grid);
        });
    };

    /* Vẽ animation theo kind; ratio = vị trí thanh trượt 0..1 để đổi màu/độ lớn. */
    function draw(ctx, W, H, kind, t, ratio) {
        ctx.clearRect(0, 0, W, H);
        ctx.lineWidth = 3; ctx.strokeStyle = '#334155'; ctx.fillStyle = '#1e3a8a';
        ctx.font = 'bold 15px system-ui';
        var cx = W / 2, i, x, y;
        function beakerPath(bx, by, bw, bh) {
            ctx.beginPath();
            ctx.moveTo(bx, by); ctx.lineTo(bx + 8, by + bh); ctx.lineTo(bx + bw - 8, by + bh); ctx.lineTo(bx + bw, by);
            ctx.stroke();
        }
        function liquid(bx, by, bw, bh, frac, color) {
            var lh = bh * frac, ly = by + bh - lh;
            ctx.save();
            ctx.beginPath();
            ctx.moveTo(bx, by); ctx.lineTo(bx + 8, by + bh); ctx.lineTo(bx + bw - 8, by + bh); ctx.lineTo(bx + bw, by);
            ctx.closePath(); ctx.clip();
            ctx.fillStyle = color; ctx.fillRect(bx, ly, bw, lh + 4);
            ctx.restore();
        }
        function bubbles(bx, by, bw, bh, n, color) {
            ctx.fillStyle = color || 'rgba(255,255,255,.85)';
            for (i = 0; i < n; i++) {
                var seed = i * 47.3;
                x = bx + 18 + (seed % (bw - 36));
                y = by + bh - 8 - ((seed * 1.3 + t * (26 + (i % 5) * 9)) % (bh - 26));
                ctx.beginPath(); ctx.arc(x, y, 3 + (i % 4), 0, 7); ctx.fill();
            }
        }
        if (kind === 'beaker' || kind === 'color' || kind === 'bubbles') {
            var bw = 190, bh = 220, bx = cx - bw / 2, by = 90;
            var col = kind === 'color'
                ? 'hsl(' + Math.round(210 - ratio * 210) + ',85%,' + Math.round(72 - ratio * 22) + '%)'
                : 'rgba(56,189,248,' + (0.35 + ratio * 0.5) + ')';
            liquid(bx, by, bw, bh, 0.45 + ratio * 0.4, col);
            if (kind === 'bubbles') bubbles(bx, by + 40, bw, bh - 50, 26);
            beakerPath(bx, by, bw, bh);
            ctx.fillStyle = '#64748b';
            for (i = 1; i <= 4; i++) ctx.fillRect(bx + bw - 34, by + bh - i * 44, 22, 3);
        } else if (kind === 'flame') {
            var fh = 90 + ratio * 130;
            ctx.fillStyle = '#475569'; ctx.fillRect(cx - 70, H - 70, 140, 16);
            for (i = 0; i < 3; i++) {
                var wob = Math.sin(t * 9 + i * 2.1) * (7 - i * 2);
                var fw = 62 - i * 16, fhh = fh * (1 - i * 0.24);
                ctx.beginPath();
                ctx.moveTo(cx - fw / 2, H - 70);
                ctx.quadraticCurveTo(cx - fw / 2, H - 70 - fhh * 0.55, cx + wob, H - 70 - fhh);
                ctx.quadraticCurveTo(cx + fw / 2, H - 70 - fhh * 0.55, cx + fw / 2, H - 70);
                ctx.closePath();
                ctx.fillStyle = ['rgba(249,115,22,.85)', 'rgba(250,204,21,.9)', 'rgba(254,249,195,.95)'][i];
                ctx.fill();
            }
            ctx.fillStyle = '#334155'; ctx.fillRect(cx - 26, H - 56, 52, 34);
            ctx.fillStyle = '#fff'; ctx.fillText('Đèn cồn', cx - 26, H - 8);
        } else if (kind === 'electrolysis') {
            var bw2 = 260, bh2 = 220, bx2 = cx - bw2 / 2, by2 = 110;
            liquid(bx2, by2, bw2, bh2, 0.85, 'rgba(59,130,246,' + (0.55 - ratio * 0.3) + ')');
            beakerPath(bx2, by2, bw2, bh2);
            [-70, 70].forEach(function (dx, idx) {
                ctx.fillStyle = idx ? '#94a3b8' : '#b45309';
                ctx.fillRect(cx + dx - 9, 60, 18, 240);
                ctx.fillStyle = '#1e3a8a';
                ctx.fillText(idx ? 'Anode (+)' : 'Cathode (−)', cx + dx - 42, 46);
                bubbles(cx + dx - 26, by2 + 30, 52, bh2 - 40, 8 + Math.round(ratio * 14));
            });
            ctx.strokeStyle = '#334155'; ctx.beginPath();
            ctx.moveTo(cx - 70, 60); ctx.lineTo(cx - 70, 30); ctx.lineTo(cx + 70, 30); ctx.lineTo(cx + 70, 60); ctx.stroke();
        } else if (kind === 'crystal') {
            var n = 5 + Math.round(ratio * 16);
            for (i = 0; i < n; i++) {
                var ang = i * 2.39996, rad = 26 + (i % 6) * 26 + ratio * 30;
                x = cx + Math.cos(ang) * rad * 1.5; y = H / 2 + Math.sin(ang) * rad * 0.82;
                var s = 13 + (i % 4) * 7 + ratio * 12;
                ctx.beginPath();
                ctx.moveTo(x, y - s); ctx.lineTo(x + s * 0.7, y); ctx.lineTo(x, y + s); ctx.lineTo(x - s * 0.7, y);
                ctx.closePath();
                ctx.fillStyle = 'hsla(' + (190 + (i % 5) * 22) + ',85%,68%,.85)'; ctx.fill();
                ctx.strokeStyle = 'rgba(30,64,175,.55)'; ctx.lineWidth = 1.6; ctx.stroke();
            }
            ctx.lineWidth = 3;
        } else if (kind === 'spring') {
            var topY = 44, restLen = 150, amp = 34 + ratio * 46;
            var ext = restLen + amp * Math.sin(t * 3.4);
            ctx.fillStyle = '#334155'; ctx.fillRect(cx - 90, 30, 180, 14);
            ctx.strokeStyle = '#2563eb'; ctx.lineWidth = 4; ctx.beginPath();
            ctx.moveTo(cx, topY);
            var coils = 9;
            for (i = 1; i <= coils * 2; i++) {
                x = cx + (i % 2 ? 30 : -30) * (i === coils * 2 ? 0 : 1);
                y = topY + ext * i / (coils * 2);
                ctx.lineTo(x, y);
            }
            ctx.stroke();
            ctx.beginPath(); ctx.arc(cx, topY + ext + 30, 30, 0, 7);
            ctx.fillStyle = '#f59e0b'; ctx.fill(); ctx.strokeStyle = '#92400e'; ctx.lineWidth = 3; ctx.stroke();
        } else if (kind === 'lens') {
            var lx = cx + 60;
            ctx.strokeStyle = '#cbd5e1'; ctx.lineWidth = 2;
            ctx.beginPath(); ctx.moveTo(24, H / 2); ctx.lineTo(W - 24, H / 2); ctx.stroke();
            ctx.beginPath();
            ctx.moveTo(lx, 60); ctx.quadraticCurveTo(lx + 34, H / 2, lx, H - 60);
            ctx.quadraticCurveTo(lx - 34, H / 2, lx, 60);
            ctx.fillStyle = 'rgba(147,197,253,.4)'; ctx.fill();
            ctx.strokeStyle = '#2563eb'; ctx.lineWidth = 3; ctx.stroke();
            var ox = 90, oy = H / 2 - 80;
            ctx.strokeStyle = '#16a34a'; ctx.lineWidth = 4;
            ctx.beginPath(); ctx.moveTo(ox, H / 2); ctx.lineTo(ox, oy); ctx.stroke();
            ctx.beginPath(); ctx.moveTo(ox - 8, oy + 12); ctx.lineTo(ox, oy); ctx.lineTo(ox + 8, oy + 12); ctx.stroke();
            var focal = 90 + ratio * 90;
            ctx.strokeStyle = '#dc2626'; ctx.lineWidth = 2.4;
            ctx.beginPath(); ctx.moveTo(ox, oy); ctx.lineTo(lx, oy); ctx.lineTo(lx + focal, H / 2); ctx.stroke();
            ctx.beginPath(); ctx.moveTo(ox, oy); ctx.lineTo(lx + focal, H / 2); ctx.stroke();
            ctx.fillStyle = '#dc2626';
            ctx.beginPath(); ctx.arc(lx + focal, H / 2, 5, 0, 7); ctx.fill();
            ctx.fillText('F′', lx + focal - 6, H / 2 + 26);
        } else if (kind === 'circuit') {
            ctx.strokeStyle = '#334155'; ctx.lineWidth = 4;
            ctx.strokeRect(90, 80, W - 180, H - 170);
            ctx.fillStyle = '#1e3a8a';
            ctx.fillRect(cx - 34, H - 118, 16, 56); ctx.fillRect(cx + 18, H - 104, 8, 28);
            ctx.fillText('Nguồn', cx - 30, H - 32);
            var bx3 = W - 90, by3 = H / 2;
            var grad = ctx.createRadialGradient(bx3, by3, 4, bx3, by3, 100);
            grad.addColorStop(0, 'rgba(250,204,21,' + (0.2 + ratio * 0.8) + ')');
            grad.addColorStop(1, 'rgba(250,204,21,0)');
            ctx.fillStyle = grad; ctx.beginPath(); ctx.arc(bx3, by3, 100, 0, 7); ctx.fill();
            ctx.beginPath(); ctx.arc(bx3, by3, 34, 0, 7);
            ctx.fillStyle = ratio > 0.5 ? '#fde047' : '#fef9c3'; ctx.fill();
            ctx.strokeStyle = '#92400e'; ctx.lineWidth = 3; ctx.stroke();
            ctx.fillStyle = '#92400e'; ctx.fillText('💡', bx3 - 11, by3 + 7);
            ctx.fillStyle = '#2563eb';
            for (i = 0; i < 8; i++) {
                var p = ((t * (0.12 + ratio * 0.3)) + i / 8) % 1, per = 2 * ((W - 180) + (H - 170)), d = p * per;
                if (d < W - 180) { x = 90 + d; y = 80; }
                else if (d < W - 180 + H - 170) { x = W - 90; y = 80 + d - (W - 180); }
                else if (d < 2 * (W - 180) + H - 170) { x = W - 90 - (d - (W - 180) - (H - 170)); y = H - 90; }
                else { x = 90; y = H - 90 - (d - 2 * (W - 180) - (H - 170)); }
                ctx.beginPath(); ctx.arc(x, y, 5, 0, 7); ctx.fill();
            }
        } else if (kind === 'magnet') {
            ctx.fillStyle = '#dc2626'; ctx.fillRect(cx - 130, H / 2 - 34, 110, 68);
            ctx.fillStyle = '#2563eb'; ctx.fillRect(cx - 20, H / 2 - 34, 110, 68);
            ctx.fillStyle = '#fff'; ctx.font = 'bold 26px system-ui';
            ctx.fillText('N', cx - 88, H / 2 + 9); ctx.fillText('S', cx + 28, H / 2 + 9);
            ctx.font = 'bold 15px system-ui';
            ctx.strokeStyle = 'rgba(37,99,235,.6)'; ctx.lineWidth = 2.4;
            for (i = 1; i <= 3; i++) {
                var rr = 46 + i * 34 + ratio * 26;
                ctx.beginPath(); ctx.ellipse(cx - 20, H / 2, rr * 1.7, rr, 0, 0, 7); ctx.stroke();
            }
            var na = Math.sin(t * 2.2) * (0.25 + ratio * 0.5);
            ctx.save(); ctx.translate(cx + 190, 86); ctx.rotate(na);
            ctx.fillStyle = '#dc2626';
            ctx.beginPath(); ctx.moveTo(0, -34); ctx.lineTo(9, 0); ctx.lineTo(-9, 0); ctx.closePath(); ctx.fill();
            ctx.fillStyle = '#64748b';
            ctx.beginPath(); ctx.moveTo(0, 34); ctx.lineTo(9, 0); ctx.lineTo(-9, 0); ctx.closePath(); ctx.fill();
            ctx.restore();
            ctx.fillStyle = '#1e3a8a'; ctx.fillText('Kim nam châm', cx + 128, 142);
        } else if (kind === 'wave') {
            ctx.strokeStyle = '#cbd5e1'; ctx.lineWidth = 2;
            ctx.beginPath(); ctx.moveTo(20, H / 2); ctx.lineTo(W - 20, H / 2); ctx.stroke();
            var lam = 260 - ratio * 170;
            ctx.strokeStyle = '#2563eb'; ctx.lineWidth = 4; ctx.beginPath();
            for (x = 20; x < W - 20; x += 3) {
                y = H / 2 - 82 * Math.sin(2 * Math.PI * ((x - 20) / lam - t * 0.9));
                x === 20 ? ctx.moveTo(x, y) : ctx.lineTo(x, y);
            }
            ctx.stroke();
            ctx.fillStyle = '#dc2626';
            for (i = 0; i < 5; i++) {
                x = 70 + i * 115;
                y = H / 2 - 82 * Math.sin(2 * Math.PI * ((x - 20) / lam - t * 0.9));
                ctx.beginPath(); ctx.arc(x, y, 8, 0, 7); ctx.fill();
            }
        } else if (kind === 'drop') {
            var gy = H - 56, dropH = 110 + ratio * 190;
            ctx.strokeStyle = '#16a34a'; ctx.lineWidth = 4;
            ctx.beginPath(); ctx.moveTo(30, gy); ctx.lineTo(W - 30, gy); ctx.stroke();
            ctx.strokeStyle = '#94a3b8'; ctx.setLineDash([5, 6]); ctx.lineWidth = 2;
            ctx.beginPath(); ctx.moveTo(cx + 90, gy - dropH); ctx.lineTo(cx + 90, gy); ctx.stroke(); ctx.setLineDash([]);
            var cyc = 1.15, ph = (t % (cyc + 0.45)) / cyc;
            if (ph <= 1) {
                y = gy - dropH + dropH * ph * ph;
                ctx.beginPath(); ctx.arc(cx, y, 20, 0, 7);
                ctx.fillStyle = '#dc2626'; ctx.fill();
                ctx.strokeStyle = '#7f1d1d'; ctx.lineWidth = 3; ctx.stroke();
            }
            ctx.fillStyle = '#166534'; ctx.fillText('h', cx + 102, gy - dropH / 2);
        } else if (kind === 'pendulum') {
            var len = 150 + ratio * 150, cy = 52;
            var th = 0.55 * Math.cos(t * Math.sqrt(9.8 / (len / 160)));
            x = cx + len * Math.sin(th); y = cy + len * Math.cos(th);
            ctx.fillStyle = '#334155'; ctx.fillRect(cx - 95, 36, 190, 14);
            ctx.strokeStyle = '#1e40af'; ctx.lineWidth = 3;
            ctx.beginPath(); ctx.moveTo(cx, cy); ctx.lineTo(x, y); ctx.stroke();
            ctx.beginPath(); ctx.arc(x, y, 27, 0, 7);
            ctx.fillStyle = '#f59e0b'; ctx.fill(); ctx.strokeStyle = '#92400e'; ctx.stroke();
        } else if (kind === 'gas') {
            var gw = 190 + ratio * 210, gx = (W - gw) / 2, gy2 = 84, gh = H - 180;
            ctx.strokeStyle = '#334155'; ctx.lineWidth = 4; ctx.strokeRect(gx, gy2, gw, gh);
            ctx.fillStyle = '#94a3b8'; ctx.fillRect(gx + gw - 18, gy2 - 8, 18, gh + 16);
            ctx.fillStyle = '#1e3a8a'; ctx.fillText('Pít-tông', gx + gw - 34, gy2 - 18);
            var speed = 0.55 + ratio * 1.5;
            ctx.fillStyle = '#dc2626';
            for (i = 0; i < 26; i++) {
                var seed2 = i * 73.7;
                x = gx + 16 + Math.abs(((seed2 + t * 52 * speed * (1 + (i % 5) * 0.22)) % ((gw - 50) * 2)) - (gw - 50));
                y = gy2 + 16 + Math.abs(((seed2 * 1.7 + t * 44 * speed * (1 + (i % 4) * 0.27)) % ((gh - 32) * 2)) - (gh - 32));
                ctx.beginPath(); ctx.arc(x, y, 6, 0, 7); ctx.fill();
            }
        }
    }

    /* Mở một thí nghiệm: canvas animation + thanh trượt + chú thích bên cạnh.
       Animation tự hủy khi canvas bị gỡ khỏi DOM. */
    window.openLabCatalogItem = function (item, bodyEl) {
        if (!item || !bodyEl) return;
        var p = item.param;
        bodyEl.innerHTML =
            '<div class="vlab-stage"><canvas width="620" height="380" aria-label="Mô phỏng ' + item.name + '"></canvas></div>' +
            '<div class="vlab-controls">' +
                '<h3 class="vlab-item-title">' + (item.subject === 'Hóa học' ? '🧪 ' : '⚛️ ') + item.name +
                    ' <span class="vlab-cat-grade">Lớp ' + item.grade + ' · ' + item.subject + '</span></h3>' +
                '<label>' + p.label + ': <span class="vlab-param-val">' + p.value + '</span> ' + p.unit + '</label>' +
                '<input type="range" class="vlab-param" min="' + p.min + '" max="' + p.max +
                    '" step="' + p.step + '" value="' + p.value + '">' +
                '<div class="vlab-result"></div>' +
                '<div class="vlab-annotation"><h3>📌 Chú thích thí nghiệm</h3>' +
                    '<p><b>Dụng cụ:</b> ' + item.apparatus + '</p>' +
                    '<p><b>Nguyên tắc / công thức:</b> ' + item.principle + '</p>' +
                    '<p><b>Các bước:</b> ' + item.steps + '</p>' +
                    '<p><b>Hiện tượng quan sát:</b> ' + item.observation + '</p>' +
                    '<p><b>Lưu ý an toàn:</b> ' + item.safety + '</p>' +
                '</div>' +
            '</div>';
        var canvas = bodyEl.querySelector('canvas');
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
        });
        update();
        var start = performance.now();
        (function loop() {
            if (!canvas.isConnected) return; /* canvas đã bị gỡ: dừng animation */
            draw(canvas.getContext('2d'), canvas.width, canvas.height,
                 item.kind, (performance.now() - start) / 1000, ratio());
            requestAnimationFrame(loop);
        })();
    };
})();
