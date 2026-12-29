// Nội dung 8 chủ đề. {31} = số trang trong giáo trình. Trong câu hỏi q, đáp án ĐẦU TIÊN luôn là đáp án đúng (app.js tự xáo).
const tb = (head, ...rows) => `<div class="scroll"><table><thead><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr></thead><tbody>${rows.map(r => `<tr>${r.map((c, i) => `<td data-l="${head[i]}">${c}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`;
const steps = (...a) => `<ol class="steps">${a.map(([b, t]) => `<li><b>${b}</b><span>${t}</span></li>`).join('')}</ol>`;
const def = t => `<blockquote>${t}</blockquote>`;
const mine = t => `<p class="note mine"><b>Phần tổng hợp.</b> ${t}</p>`;
const upd = t => `<p class="note upd"><b>Sách đã cũ ở chỗ này.</b> ${t}</p>`;
const tip = t => `<p class="note tip"><b>Mẹo nhớ.</b> ${t}</p>`;
const trap = t => `<p class="note trap"><b>Dễ nhầm.</b> ${t}</p>`;

const TOPICS = [
{
  t: 'Đặc trưng và chức năng của nhà nước',
  full: 'Những đặc trưng cơ bản của nhà nước và chức năng của nhà nước, ý nghĩa của việc nghiên cứu những vấn đề này',
  pg: 'tr. 29–34 và 87–109',
  core: 'Đặc trưng trả lời câu hỏi <b>nhà nước khác các tổ chức khác ở đâu</b> (5 điểm). Chức năng trả lời câu hỏi <b>nhà nước sinh ra để làm gì</b>.',
  s: [
    ['Trả lời thẳng câu hỏi', tb(['Đề hỏi', 'Trả lời ngắn'],
        ['Đặc trưng cơ bản của nhà nước', '5 đặc trưng: có quyền lực đặc biệt; quản lí dân cư theo lãnh thổ; thực thi chủ quyền quốc gia; ban hành pháp luật; quy định, thực hiện thu thuế và phát hành tiền {32–34}'],
        ['Chức năng của nhà nước', 'Là những mặt hoạt động cơ bản của nhà nước {87–88}. Theo phạm vi: đối nội, đối ngoại {90–91}. Nhà nước Việt Nam hiện nay có 6 chức năng {101–109}'],
        ['Ý nghĩa của việc nghiên cứu', 'Phân biệt nhà nước với tổ chức khác, hiểu bản chất nhà nước, làm cơ sở tổ chức bộ máy và hoàn thiện pháp luật <i>(phần tổng hợp)</i>'])],
    ['Nhà nước là gì?', def('Nhà nước là tổ chức quyền lực đặc biệt của xã hội, bao gồm một lớp người được tách ra từ xã hội để chuyên thực thi quyền lực, nhằm tổ chức và quản lí xã hội, phục vụ lợi ích chung của toàn xã hội cũng như lợi ích của lực lượng cầm quyền trong xã hội. {31}') +
      '<p>Nhà nước chỉ là một bộ phận của xã hội, và là một trong ba yếu tố hợp thành quốc gia. Vì vậy đừng viết "nhà nước = xã hội" hay "nhà nước = quốc gia". {31}</p>'],
    ['5 đặc trưng của nhà nước', steps(
      ['Quyền lực đặc biệt', 'Quyền lực nhà nước bao trùm mọi lĩnh vực, chi phối mọi cá nhân, tổ chức. Có một lớp người tách khỏi sản xuất, lập thành bộ máy từ trung ương xuống địa phương. {32}'],
      ['Quản lí dân cư theo lãnh thổ', 'Không phân biệt huyết thống, dân tộc, giới tính. Cư trú ở đâu thì thực hiện quyền và nghĩa vụ ở đó. {32}'],
      ['Thực thi chủ quyền quốc gia', 'Là tổ chức duy nhất đại diện chính thức, hợp pháp cho quốc gia. Tự quyết đối nội, đối ngoại, không phụ thuộc bên ngoài. {33}'],
      ['Ban hành pháp luật', 'Là tổ chức duy nhất có quyền ban hành pháp luật và dùng pháp luật để quản lí xã hội. {33}'],
      ['Thu thuế, phát hành tiền', 'Thuế nuôi bộ máy không trực tiếp sản xuất và là nguồn lực phát triển. Chỉ nhà nước có quyền này. {33–34}']) +
      tip('<b>Quyền – Dân – Chủ – Luật – Thuế</b>: Quyền lực, Dân cư theo lãnh thổ, Chủ quyền, pháp Luật, Thuế và tiền.') +
      '<p><b>Ví dụ so sánh:</b> câu lạc bộ sinh viên cũng có nội quy và thu quỹ, nhưng chỉ áp dụng cho thành viên tự nguyện. Nhà nước ban hành luật áp dụng cho mọi người và có quyền cưỡng chế.</p>'],
    ['Chức năng của nhà nước', def('Chức năng nhà nước là những mặt hoạt động cơ bản của nhà nước, phù hợp với bản chất, mục đích, nhiệm vụ của nhà nước và được xác định bởi điều kiện kinh tế xã hội của đất nước trong những giai đoạn phát triển của nó. {87–88}') +
      tb(['Khái niệm', 'Trả lời câu hỏi', 'Ví dụ'],
        ['Chức năng', 'Sinh ra để làm gì?', 'Chức năng kinh tế'],
        ['Nhiệm vụ', 'Phải giải quyết việc gì để đạt mục tiêu?', 'Kiềm chế lạm phát năm nay (trước mắt); công nghiệp hoá đất nước (chiến lược)'],
        ['Vai trò', 'Có tác dụng, tầm quan trọng gì?', 'Vai trò của nhà nước đối với xã hội']) +
      trap('Nhiệm vụ <b>trước mắt</b> hẹp hơn chức năng, còn nhiệm vụ <b>chiến lược</b> lại rộng hơn chức năng vì được thực hiện qua nhiều chức năng. {88}') +
      '<p><b>Chức năng phụ thuộc vào:</b> điều kiện kinh tế - xã hội từng thời kì; bản chất, mục tiêu, nhiệm vụ của nhà nước. {88–89}</p><p><b>Các chức năng liên hệ với nhau:</b> làm tốt chức năng này giúp thực hiện chức năng khác. Ví dụ bảo vệ được Tổ quốc thì mới tổ chức, quản lí kinh tế tốt. {89}</p>'],
    ['Phân loại và cách thực hiện', tb(['Căn cứ', 'Các loại'],
        ['Phạm vi hoạt động', '<b>Đối nội:</b> quan hệ với cá nhân, tổ chức trong nước. <b>Đối ngoại:</b> quan hệ với quốc gia, dân tộc khác {90–91}'],
        ['Lĩnh vực hoạt động', 'Kinh tế; xã hội; trấn áp; tiến hành chiến tranh xâm lược; bảo vệ trật tự pháp luật, quyền và lợi ích hợp pháp; bảo vệ đất nước; quan hệ với các nước khác {91–92}'],
        ['Căn cứ khác', 'Tính giai cấp / tính xã hội; cai trị / phục vụ; lập pháp / hành pháp / tư pháp {92}']) +
      '<p><b>Nội dung từng chức năng theo lĩnh vực</b> {91–92}:</p>' + tb(['Chức năng', 'Để làm gì?'],
        ['Kinh tế', 'Củng cố, bảo vệ cơ sở tồn tại của nhà nước; ổn định và phát triển kinh tế'],
        ['Xã hội', 'Giải quyết môi trường, giáo dục, y tế, việc làm, phòng chống thiên tai'],
        ['Trấn áp', 'Trấn áp sự phản kháng của giai cấp bị trị, bảo vệ lợi ích của giai cấp thống trị'],
        ['Chiến tranh xâm lược', 'Xâm chiếm, mở rộng lãnh thổ; có ở nhà nước chủ nô, phong kiến, tư sản giai đoạn đế quốc trở về trước'],
        ['Bảo vệ trật tự pháp luật', 'Phòng, chống tội phạm và vi phạm; bảo vệ quyền, lợi ích hợp pháp'],
        ['Bảo vệ đất nước', 'Chống xâm lược và các ảnh hưởng tiêu cực từ bên ngoài'],
        ['Quan hệ với nước khác', 'Hợp tác để phát triển và cùng giải quyết vấn đề quốc tế']) +
      '<ul><li><b>3 hình thức thực hiện</b> {89–90}: <b>xây dựng pháp luật</b> (đặt ra quy định); <b>tổ chức thực hiện pháp luật</b> (phổ biến, hướng dẫn, gỡ vướng mắc); <b>bảo vệ pháp luật</b> (xử lí vi phạm).</li><li><b>2 phương pháp</b> {90}: <b>giáo dục, thuyết phục</b> (để mọi người hiểu và tự giác làm); <b>cưỡng chế</b> (buộc phải làm, người bị cưỡng chế chịu bất lợi).</li></ul>' +
      '<p><b>Xu hướng phát triển:</b> số lượng, nội dung, phương thức thực hiện ngày càng phong phú, dân chủ. Từ sau Chiến tranh thế giới thứ hai, nhà nước chuyển dần từ "cai trị" sang "phục vụ". {93–101}</p>'],
    ['6 chức năng của Nhà nước Việt Nam hiện nay', steps(
      ['Kinh tế', 'Tổ chức và quản lí nền kinh tế thị trường định hướng xã hội chủ nghĩa. {101–103}'],
      ['Chính trị', 'Giữ vững an ninh chính trị, chống các lực lượng chống đối. {103}'],
      ['Xã hội', 'Văn hoá, giáo dục, y tế, khoa học, dân tộc, tôn giáo, môi trường. {103–107}'],
      ['Bảo vệ trật tự pháp luật', 'Bảo vệ quyền, lợi ích hợp pháp của cá nhân, tổ chức. {107–108}'],
      ['Bảo vệ đất nước', 'Quốc phòng toàn dân, toàn vẹn lãnh thổ. {108}'],
      ['Quan hệ với các nước khác', 'Đa phương hoá, đa dạng hoá, giữ độc lập, chủ quyền. {108–109}'])],
    ['Ý nghĩa của việc nghiên cứu', mine('Sách không có mục riêng cho câu này. Các ý dưới đây được rút ra từ nội dung hai chương.') +
      '<ul><li><b>Về nhận thức:</b> phân biệt nhà nước với các tổ chức xã hội khác; hiểu đúng bản chất nhà nước, vì chức năng là nơi bản chất bộc lộ rõ nhất. {89}</li><li><b>Về tổ chức bộ máy:</b> chức năng quyết định cần lập cơ quan nào, quy mô ra sao. {116}</li><li><b>Về thực tiễn:</b> làm cơ sở hoàn thiện pháp luật, chọn phương pháp quản lí, chuyển sang nhà nước phục vụ.</li><li><b>Với công dân:</b> hiểu vì sao phải nộp thuế, chấp hành luật, và biết yêu cầu nhà nước phục vụ đúng chức năng.</li></ul>'],
  ],
  o: ['Mở bài: định nghĩa nhà nước (tr. 31), nêu hai vấn đề sẽ trình bày.', 'Phân tích 5 đặc trưng, mỗi đặc trưng nêu nội dung, so sánh với tổ chức khác, cho một ví dụ.', 'Khái niệm chức năng; phân biệt với nhiệm vụ và vai trò.', 'Phân loại chức năng; hình thức và phương pháp thực hiện.', 'Liên hệ 6 chức năng của Nhà nước Việt Nam.', 'Mối liên hệ: nhờ có các đặc trưng (quyền lực, pháp luật, thuế) nhà nước mới thực hiện được chức năng.', 'Kết: ý nghĩa về nhận thức, tổ chức bộ máy và thực tiễn.'],
  f: [
    ['Đặc trưng nào quan trọng nhất?', 'Có thể chọn quyền lực đặc biệt, vì các đặc trưng còn lại đều dựa vào nó: có quyền lực công thì mới ban hành được luật chung, thu được thuế và đại diện cho quốc gia. Đây là lập luận, không phải kết luận có sẵn trong sách.'],
    ['Doanh nghiệp hay hội cũng thu phí, khác gì thuế?', 'Phí hội là thoả thuận của thành viên tự nguyện. Thuế là khoản buộc phải nộp theo pháp luật và chỉ nhà nước có quyền quy định. (tr. 33–34)'],
    ['Nhà nước xã hội chủ nghĩa còn chức năng xâm lược không?', 'Không. Sách coi việc mất đi chức năng này cũng là biểu hiện của sự phát triển. (tr. 94)'],
  ],
  c: [
    ['5 đặc trưng của nhà nước?', 'Quyền lực đặc biệt; quản lí dân cư theo lãnh thổ; thực thi chủ quyền quốc gia; ban hành pháp luật; thu thuế và phát hành tiền.'],
    ['Nhà nước quản lí dân cư dựa trên tiêu chí nào?', 'Lãnh thổ (nơi cư trú), không theo huyết thống, dân tộc, giới tính.'],
    ['Chức năng nhà nước là gì?', 'Những mặt hoạt động cơ bản của nhà nước, phù hợp với bản chất, mục đích, nhiệm vụ và do điều kiện kinh tế - xã hội xác định.'],
    ['3 hình thức thực hiện chức năng?', 'Xây dựng pháp luật; tổ chức thực hiện pháp luật; bảo vệ pháp luật.'],
    ['2 phương pháp thực hiện chức năng?', 'Giáo dục, thuyết phục; cưỡng chế.'],
    ['Phân loại chức năng theo phạm vi hoạt động?', 'Đối nội và đối ngoại.'],
    ['6 chức năng của Nhà nước Việt Nam?', 'Kinh tế; chính trị; xã hội; bảo vệ trật tự pháp luật; bảo vệ đất nước; quan hệ với các nước khác.'],
    ['Xu hướng của chức năng nhà nước từ sau Thế chiến II?', 'Chuyển dần từ "cai trị" sang "phục vụ".'],
  ],
  q: [
    ['Đặc trưng nào KHÔNG phải của riêng nhà nước?', ['Có điều lệ, nội quy cho thành viên', 'Có quyền ban hành pháp luật', 'Có quyền quy định và thu thuế', 'Thực thi chủ quyền quốc gia'], 'Tổ chức nào cũng có thể có điều lệ. Ba điều còn lại chỉ nhà nước có.', '33–34'],
    ['Nhà nước quản lí dân cư theo tiêu chí nào?', ['Lãnh thổ nơi họ cư trú', 'Huyết thống và dòng họ', 'Quan điểm chính trị', 'Nghề nghiệp, giới tính'], 'Người dân ở địa vực nào thì chịu sự quản lí của nhà nước ở đó.', '32'],
    ['"Nhà nước là tổ chức duy nhất có quyền ban hành pháp luật." Nhận định này:', ['Đúng, vì nhà nước đại diện chính thức cho toàn xã hội', 'Sai, vì đảng phái cũng ban hành pháp luật', 'Sai, vì doanh nghiệp cũng ban hành nội quy', 'Đúng, nhưng chỉ với nhà nước đơn nhất'], 'Nội quy, điều lệ không phải là pháp luật.', '33'],
    ['Chức năng nhà nước được hiểu là:', ['Những mặt hoạt động cơ bản của nhà nước', 'Công việc cụ thể phải làm trong một năm', 'Tầm quan trọng của nhà nước với xã hội', 'Số lượng cơ quan trong bộ máy nhà nước'], 'Công việc cụ thể trước mắt là nhiệm vụ, còn tầm quan trọng là vai trò.', '87–88'],
    ['So với chức năng, nhiệm vụ chiến lược của nhà nước có phạm vi:', ['Rộng hơn, vì thực hiện qua nhiều chức năng', 'Hẹp hơn, vì chỉ phục vụ một chức năng', 'Bằng nhau, hai khái niệm là một', 'Không liên quan đến chức năng'], 'Nhiệm vụ trước mắt mới là loại hẹp hơn chức năng.', '88'],
    ['Căn cứ vào phạm vi hoạt động, chức năng nhà nước gồm:', ['Đối nội và đối ngoại', 'Kinh tế và xã hội', 'Lập pháp, hành pháp, tư pháp', 'Cai trị và phục vụ'], 'Các cách chia còn lại dùng căn cứ khác.', '90–92'],
    ['Hai phương pháp cơ bản để thực hiện chức năng nhà nước là:', ['Giáo dục, thuyết phục và cưỡng chế', 'Xây dựng và bảo vệ pháp luật', 'Đối nội và đối ngoại', 'Khen thưởng và kỉ luật'], 'Xây dựng, bảo vệ pháp luật là hình thức thực hiện, không phải phương pháp.', '89–90'],
    ['Nhà nước chi ngân sách tiêm chủng miễn phí cho trẻ em. Đây là thực hiện chức năng:', ['Xã hội', 'Kinh tế', 'Chính trị', 'Bảo vệ đất nước'], 'Y tế thuộc chức năng xã hội.', '103–105'],
    ['Chức năng nào mất đi ở nhà nước xã hội chủ nghĩa?', ['Tiến hành chiến tranh xâm lược', 'Tổ chức và quản lí kinh tế', 'Bảo vệ đất nước', 'Thiết lập quan hệ với nước khác'], 'Sách xem đây cũng là một biểu hiện phát triển của chức năng nhà nước.', '94'],
  ],
},
{
  t: 'Các hình thức chính thể trên thế giới',
  full: 'Các hình thức chính thể của nhà nước trên thế giới, ý nghĩa của việc nghiên cứu này',
  pg: 'tr. 137–139, 144–154 và 158',
  core: 'Muốn biết chính thể, hỏi: <b>quyền lực tối cao thuộc về ai và người đó có quyền bằng cách nào?</b> Truyền ngôi cho một cá nhân là quân chủ. Bầu ra cơ quan đại diện là cộng hoà.',
  s: [
    ['Trả lời thẳng câu hỏi', tb(['Đề hỏi', 'Trả lời ngắn'],
        ['Các hình thức chính thể trên thế giới', '2 dạng cơ bản {138}. <b>Quân chủ:</b> tuyệt đối; hạn chế (đại diện đẳng cấp, nhị hợp, đại nghị) {138–139}. <b>Cộng hoà:</b> quý tộc; dân chủ {139}. Cộng hoà dân chủ tư sản có 3 dạng: tổng thống, đại nghị, hỗn hợp {149}'],
        ['Ý nghĩa của việc nghiên cứu', 'Hiểu cách tổ chức quyền lực tối cao; nhận diện đúng chính thể theo thực quyền; tiếp thu có chọn lọc; hiểu và hoàn thiện chính thể Việt Nam <i>(phần tổng hợp)</i>'])],
    ['Hình thức chính thể là gì?', def('Hình thức chính thể là cách thức và trình tự thành lập cơ quan cao nhất của quyền lực nhà nước, xác lập mối quan hệ giữa cơ quan đó với cơ quan cấp cao khác và với nhân dân. {137}') +
      '<p><b>4 câu hỏi để xem xét một chính thể</b> {137–138}:</p><ol><li>Quyền lực tối cao trao cho cơ quan nào?</li><li>Cơ quan đó được lập ra bằng cách nào?</li><li>Quan hệ với các cơ quan cấp cao khác ra sao?</li><li>Nhân dân tham gia đến đâu?</li></ol>'],
    ['Sơ đồ các chính thể', `<div class="tree"><div><h4>Quân chủ</h4><p>Quyền lực tối cao tập trung toàn bộ hoặc một phần vào một cá nhân, theo lối cha truyền con nối. {138}</p><ul><li><b>Tuyệt đối:</b> vua có quyền tối cao, vô hạn ở cả lập pháp, hành pháp, tư pháp {138}</li><li><b>Hạn chế:</b> vua chia sẻ quyền với cơ quan khác {138–139}<ul><li>Đại diện đẳng cấp</li><li>Nhị hợp</li><li>Đại nghị</li></ul></li></ul></div><div><h4>Cộng hoà</h4><p>Quyền lực cao nhất thuộc về cơ quan (tập thể) đại diện của nhân dân, thường do bầu cử, có nhiệm kì. {139}</p><ul><li><b>Quý tộc:</b> chỉ tầng lớp quý tộc có quyền bầu {139}</li><li><b>Dân chủ:</b> các tầng lớp nhân dân có quyền bầu {139}<ul><li>Tổng thống</li><li>Đại nghị</li><li>Hỗn hợp (lưỡng tính)</li><li>Các dạng cộng hoà ở nhà nước xã hội chủ nghĩa</li></ul></li></ul></div></div>`],
    ['Phân biệt quân chủ và cộng hoà', tb(['Tiêu chí', 'Quân chủ', 'Cộng hoà'],
        ['Quyền lực tối cao thuộc về', 'Một cá nhân (vua), toàn bộ hoặc một phần {138}', 'Cơ quan đại diện của nhân dân: quốc hội, nghị viện {139}'],
        ['Có quyền bằng cách nào', 'Thường là cha truyền con nối {138}', 'Thường qua bầu cử {139}'],
        ['Thời gian nắm quyền', 'Thường là suốt đời {138}', 'Theo nhiệm kì {139}'],
        ['Nhân dân tham gia', 'Không bầu ra nhà vua', 'Bầu cơ quan tối cao; phạm vi người được bầu cử khác nhau giữa cộng hoà quý tộc và dân chủ {139}'])],
    ['Ba dạng quân chủ hạn chế', tb(['Dạng', 'Vua còn quyền gì?', 'Nơi từng có hoặc đang có'],
      ['Đại diện đẳng cấp', 'Có cơ quan đại diện các đẳng cấp để vua tham vấn, nhất là về thuế {145}', 'Châu Âu thế kỉ XIII, XIV'],
      ['Nhị hợp', 'Nghị viện giữ lập pháp, vua giữ hành pháp. Bộ trưởng chịu trách nhiệm trước cả vua và nghị viện, như "nàng dâu có hai bà mẹ chồng" {145–146}', 'Anh thế kỉ XVII, XVIII; Đức (Hiến pháp 1871); Nhật (Hiến pháp 1889)'],
      ['Đại nghị', 'Vua "ngự trị nhưng không cai trị", chỉ mang tính nghi lễ, tượng trưng. Thủ tướng là nhân vật trung tâm {146–147}', 'Anh, Nhật, Thuỵ Điển']) ],
    ['Ba dạng cộng hoà dân chủ tư sản', '<p>Sách có hẳn ba câu ôn tập về phần này (câu 8, 9, 10, tr. 160). So sánh theo từng tiêu chí:</p>' + tb(['Tiêu chí', 'Tổng thống', 'Đại nghị', 'Hỗn hợp'],
      ['Ai bầu tổng thống?', 'Cử tri', 'Nghị viện', 'Thường là cử tri <i>(ngoài sách)</i>'],
      ['Ai đứng đầu chính phủ?', 'Tổng thống, không có thủ tướng', 'Thủ tướng', 'Về pháp lí là thủ tướng, nhưng tổng thống điều hành được chính phủ'],
      ['Chính phủ chịu trách nhiệm trước ai?', 'Tổng thống; nghị viện không lật đổ được chính phủ', 'Nghị viện; có thể bị bất tín nhiệm', 'Nghị viện, nhưng khả năng kiểm tra của nghị viện rất hạn chế'],
      ['Giải tán nghị viện?', 'Không có quyền', 'Có, thực hiện theo ý chính phủ', 'Tổng thống có quyền'],
      ['Kiềm chế lẫn nhau', 'Tổng thống phủ quyết dự luật; nghị viện xét xử theo thủ tục "đàn hặc"', 'Nghị viện giám sát, bất tín nhiệm chính phủ; tổng thống giải tán nghị viện theo ý chính phủ', 'Tổng thống giải tán nghị viện; nghị viện kiểm tra chính phủ ở mức hạn chế'],
      ['Phân quyền', 'Cứng rắn, rõ rệt nhất', 'Mềm dẻo', 'Trung gian'],
      ['Ví dụ', 'Mỹ, Philippines', 'Đức, Ý <i>(ngoài sách)</i>', 'Pháp, Bồ Đào Nha, Nga'],
      ['Trang', '{149–150}', '{150–152}', '{152}']) +
      tip('Cộng hoà <b>tổng thống</b>: tổng thống "làm thật". Cộng hoà <b>đại nghị</b>: tổng thống "làm lễ". <b>Hỗn hợp</b>: tổng thống mạnh nhưng vẫn có thủ tướng.') +
      trap('Có tổng thống chưa chắc là cộng hoà tổng thống. Có vua chưa chắc là quân chủ tuyệt đối.')],
    ['Chính thể ở nhà nước xã hội chủ nghĩa và Việt Nam', '<ul><li>Các dạng đã có: <b>Công xã Pari</b> (1871), <b>Cộng hoà Xô Viết</b>, <b>Cộng hoà dân chủ nhân dân</b>, <b>Cộng hoà Cuba</b>. {153–154}</li><li><b>Việt Nam: cộng hoà dân chủ nhân dân.</b> Quốc hội là cơ quan đại diện cao nhất của nhân dân, cơ quan quyền lực nhà nước cao nhất, do dân bầu theo nguyên tắc phổ thông, bình đẳng, trực tiếp. {158}</li><li>Đủ 18 tuổi được bầu cử, đủ 21 tuổi được ứng cử vào Quốc hội. {158}</li></ul>'],
    ['Chính thể thay đổi qua các kiểu nhà nước', tb(['Kiểu nhà nước', 'Quân chủ', 'Cộng hoà'],
      ['Chủ nô', 'Tuyệt đối, chủ yếu ở phương Đông {144}', 'Quý tộc: Sparte, La Mã. Dân chủ: Athens {147–148}'],
      ['Phong kiến', 'Phổ biến là tuyệt đối; châu Âu có đại diện đẳng cấp {144–145}', 'Chỉ ở một số thành phố lớn châu Âu {149}'],
      ['Tư sản', 'Hạn chế: nhị hợp, đại nghị {145}', 'Dân chủ: tổng thống, đại nghị, hỗn hợp {149}'],
      ['Xã hội chủ nghĩa', 'Không còn {147}', 'Chỉ có cộng hoà dân chủ {152}'])],
    ['Ý nghĩa của việc nghiên cứu', mine('Sách không có mục riêng cho câu này, các ý dưới đây do mình tổng hợp.') +
      '<ul><li><b>Về lí luận:</b> hiểu cách tổ chức quyền lực tối cao và xu hướng chung: từ quyền lực của một người sang quyền lực của nhân dân.</li><li><b>Về nhận diện:</b> xác định đúng chính thể của một nước dựa trên thực quyền, không dựa vào tên gọi.</li><li><b>Về thực tiễn:</b> học hỏi có chọn lọc cách phân công, kiểm soát quyền lực. Không sao chép máy móc, vì chính thể phụ thuộc kinh tế, tương quan lực lượng, truyền thống dân tộc. {143}</li><li><b>Với Việt Nam:</b> giải thích vì sao chọn cộng hoà dân chủ nhân dân và hướng hoàn thiện Quốc hội, Chính phủ, Toà án.</li></ul>'],
  ],
  o: ['Mở bài: hình thức nhà nước gồm 3 yếu tố; chính thể là yếu tố về tổ chức quyền lực ở cấp tối cao.', 'Khái niệm và 4 nội dung cần xem xét khi xác định chính thể.', 'Chính thể quân chủ: khái niệm, tuyệt đối, hạn chế (3 dạng).', 'Chính thể cộng hoà: khái niệm, quý tộc, dân chủ.', 'So sánh cộng hoà tổng thống, đại nghị, hỗn hợp bằng bảng.', 'Liên hệ Việt Nam: cộng hoà dân chủ nhân dân, chứng minh qua vị trí của Quốc hội.', 'Kết: ý nghĩa lí luận và thực tiễn.'],
  f: [
    ['Anh có vua, vì sao vẫn được coi là dân chủ?', 'Vì vua Anh chỉ mang tính tượng trưng. Quyền lập pháp thuộc nghị viện, quyền hành pháp thuộc chính phủ do thủ tướng đứng đầu. Chính thể là quân chủ, còn chế độ chính trị vẫn có thể là dân chủ. (tr. 146–147)'],
    ['Quân chủ đại nghị khác cộng hoà đại nghị ở đâu?', 'Khác ở nguyên thủ: vua thường lên ngôi do truyền kế, còn tổng thống do nghị viện bầu. Giống ở chỗ nguyên thủ đều không có thực quyền và chính phủ chịu trách nhiệm trước nghị viện. (tr. 146–152)'],
    ['Vì sao Việt Nam không phải cộng hoà đại nghị?', 'Quyền lực nhà nước ở Việt Nam thống nhất, Quốc hội là cơ quan quyền lực nhà nước cao nhất, có phân công, phối hợp, kiểm soát, chứ không tổ chức theo thuyết phân quyền. Sách xếp là cộng hoà dân chủ nhân dân. (tr. 124, 158)'],
  ],
  c: [
    ['Hình thức chính thể là gì?', 'Cách thức, trình tự lập cơ quan cao nhất của quyền lực nhà nước và quan hệ của nó với cơ quan cấp cao khác và nhân dân.'],
    ['Khác nhau cốt lõi giữa quân chủ và cộng hoà?', 'Quân chủ: quyền lực tối cao (toàn bộ hoặc một phần) thuộc một cá nhân, cha truyền con nối. Cộng hoà: thuộc cơ quan đại diện của nhân dân, thường do bầu cử, có nhiệm kì.'],
    ['3 dạng quân chủ hạn chế?', 'Đại diện đẳng cấp; nhị hợp; đại nghị.'],
    ['"Ngự trị nhưng không cai trị" nói về chính thể nào?', 'Quân chủ đại nghị.'],
    ['"Nàng dâu có hai bà mẹ chồng" nói về ai?', 'Bộ trưởng trong quân chủ nhị hợp: chịu trách nhiệm trước cả vua và nghị viện.'],
    ['3 dạng cộng hoà dân chủ tư sản?', 'Tổng thống; đại nghị; hỗn hợp (lưỡng tính).'],
    ['Dấu hiệu nhận ra cộng hoà tổng thống?', 'Tổng thống vừa đứng đầu quốc gia vừa đứng đầu chính phủ, không có thủ tướng, do cử tri bầu.'],
    ['Pháp, Nga, Bồ Đào Nha theo chính thể nào?', 'Cộng hoà hỗn hợp (lưỡng tính).'],
    ['Chính thể của Việt Nam hiện nay?', 'Cộng hoà dân chủ nhân dân.'],
  ],
  q: [
    ['Căn cứ cơ bản để phân biệt quân chủ với cộng hoà là:', ['Quyền lực tối cao thuộc về ai và được lập ra bằng cách nào', 'Diện tích lãnh thổ và số dân của quốc gia', 'Quan hệ giữa trung ương và địa phương', 'Phương pháp nhà nước dùng để cai trị'], 'Quan hệ trung ương, địa phương thuộc hình thức cấu trúc; phương pháp thuộc chế độ chính trị.', '137–139'],
    ['Trong chính thể quân chủ đại nghị, nhà vua:', ['Mang tính tượng trưng, không trực tiếp điều hành', 'Nắm toàn bộ quyền hành pháp', 'Nắm quyền tối cao ở cả ba lĩnh vực', 'Do nghị viện bầu theo nhiệm kì'], 'Vua "ngự trị nhưng không cai trị".', '146'],
    ['Nước nào sau đây theo cộng hoà tổng thống?', ['Mỹ', 'Anh', 'Pháp', 'Nhật Bản'], 'Anh, Nhật là quân chủ đại nghị; Pháp là cộng hoà hỗn hợp.', '147, 149, 152'],
    ['Đặc điểm nào là của cộng hoà tổng thống?', ['Không có chức vụ thủ tướng', 'Tổng thống do nghị viện bầu', 'Nghị viện có quyền lật đổ chính phủ', 'Tổng thống có quyền giải tán nghị viện'], 'Tổng thống vừa là nguyên thủ vừa đứng đầu chính phủ. Nghị viện và tổng thống độc lập với nhau.', '150'],
    ['Nước X: tổng thống do nghị viện bầu và chỉ mang tính nghi lễ; thủ tướng điều hành, có thể bị nghị viện bất tín nhiệm. X theo:', ['Cộng hoà đại nghị', 'Cộng hoà tổng thống', 'Cộng hoà hỗn hợp', 'Quân chủ đại nghị'], 'Tổng thống do nghị viện bầu và không có thực quyền là dấu hiệu của cộng hoà đại nghị.', '150–152'],
    ['Nước Y: tổng thống rất mạnh, được giải tán nghị viện; người đứng đầu chính phủ về pháp lí là thủ tướng. Y theo:', ['Cộng hoà hỗn hợp', 'Cộng hoà đại nghị', 'Cộng hoà tổng thống', 'Quân chủ nhị hợp'], 'Vừa có nét tổng thống, vừa có nét đại nghị.', '152'],
    ['Trong quân chủ nhị hợp, quyền lực chia thế nào?', ['Nghị viện nắm lập pháp, vua nắm hành pháp', 'Vua nắm lập pháp, nghị viện nắm hành pháp', 'Vua nắm cả ba quyền', 'Thủ tướng nắm hành pháp, vua làm biểu tượng'], 'Vua bị hạn chế ở lập pháp nhưng vẫn trực tiếp nắm hành pháp.', '145'],
    ['Cộng hoà quý tộc khác cộng hoà dân chủ ở điểm:', ['Đối tượng được quyền bầu cơ quan tối cao', 'Nhiệm kì của cơ quan tối cao', 'Có hay không có nhà vua', 'Cấu trúc đơn nhất hay liên bang'], 'Quý tộc: quyền bầu thuộc tầng lớp quý tộc. Dân chủ: thuộc các tầng lớp nhân dân.', '139'],
    ['Chính thể của Nhà nước Việt Nam hiện nay là:', ['Cộng hoà dân chủ nhân dân', 'Cộng hoà đại nghị', 'Cộng hoà Xô Viết', 'Cộng hoà hỗn hợp'], 'Quốc hội là cơ quan đại diện cao nhất, do nhân dân bầu.', '158'],
  ],
},
{
  t: 'Hình thức nhà nước và bộ máy nhà nước',
  full: 'Mối quan hệ giữa hình thức nhà nước với bộ máy nhà nước',
  pg: 'tr. 111–136 và 137–160',
  core: '<b>Hình thức quy định cách tổ chức bộ máy; bộ máy thể hiện hình thức và tác động trở lại.</b> Hai mặt này thống nhất vì cùng nói về việc tổ chức, thực hiện quyền lực nhà nước, nhưng không phải là một.',
  s: [
    ['Trả lời thẳng câu hỏi', mine('Sách trình bày hai khái niệm ở hai chương riêng (V và VI), không có mục "mối quan hệ". Các ý dưới đây là lập luận dựa trên nội dung hai chương.') +
      '<p>Đề hỏi <b>mối quan hệ</b>, nên phần chính của bài là 4 ý này. Khái niệm chỉ cần nêu ngắn.</p>' +
      '<ol><li><b>Thống nhất:</b> cả hai cùng gắn với việc tổ chức và thực hiện quyền lực nhà nước.</li><li><b>Hình thức quy định bộ máy:</b> chọn hình thức nào thì lập bộ máy theo cách đó.</li><li><b>Bộ máy thể hiện hình thức và tác động trở lại:</b> nhìn bộ máy biết hình thức; bộ máy đổi đến mức nào đó thì hình thức đổi theo.</li><li><b>Không đồng nhất:</b> bộ máy có thể thay đổi mà hình thức vẫn giữ nguyên.</li></ol>' +
      '<p><b>Đoạn mở đầu có thể dùng:</b> "Hình thức nhà nước và bộ máy nhà nước có mối quan hệ chặt chẽ, tác động qua lại. Hình thức nhà nước là cách thức tổ chức và phương pháp thực hiện quyền lực nhà nước, còn bộ máy nhà nước là hệ thống cơ quan trực tiếp thực hiện quyền lực đó. Vì vậy, hình thức quy định cách tổ chức bộ máy; ngược lại, bộ máy là nơi hình thức được thể hiện và có thể làm hình thức biến đổi."</p>'],
    ['Hai khái niệm (nêu ngắn)', def('Hình thức nhà nước là cách thức tổ chức quyền lực nhà nước và phương pháp thực hiện quyền lực nhà nước. {137}') + def('Bộ máy nhà nước là hệ thống các cơ quan nhà nước từ trung ương tới địa phương, được tổ chức và hoạt động theo quy định của pháp luật để thực hiện các chức năng, nhiệm vụ của nhà nước. {111}') +
      '<p>Hình thức nhà nước gồm 3 yếu tố: hình thức chính thể, hình thức cấu trúc, chế độ chính trị {137}. Ba yếu tố này chính là ba đường nối sang bộ máy ở ý 2.</p>'],
    ['Ý 1: thống nhất với nhau', '<p>Điểm chung là <b>quyền lực nhà nước</b>:</p><ul><li>Hình thức trả lời quyền lực được tổ chức, thực hiện <b>theo cách nào</b>. {137}</li><li>Bộ máy gồm các cơ quan <b>nhân danh và sử dụng</b> quyền lực đó. {112}</li></ul><p>Không có bộ máy thì hình thức chỉ là ý tưởng. Không theo một hình thức nào thì các cơ quan không thành hệ thống.</p>'],
    ['Ý 2: hình thức quy định cách tổ chức bộ máy', tb(['Yếu tố hình thức', 'Quy định mặt nào của bộ máy', 'Ví dụ'],
        ['<b>Chính thể</b><br>chiều ngang, ở cấp tối cao', 'Có những cơ quan tối cao nào, lập ra bằng cách nào, quan hệ với nhau ra sao {137–138}', 'Cộng hoà tổng thống: không có thủ tướng. Cộng hoà đại nghị: có cả tổng thống và thủ tướng {150}'],
        ['<b>Cấu trúc</b><br>chiều dọc, trung ương và địa phương', 'Có mấy hệ thống cơ quan, quan hệ trung ương và địa phương thế nào', 'Đơn nhất: một hệ thống chính quyền. Liên bang: nhiều hệ thống, một của liên bang, một của mỗi bang {141}'],
        ['<b>Chế độ chính trị</b><br>phương pháp', 'Bộ máy hoạt động dân chủ hay độc đoán, dân tham gia đến đâu', 'Dân chủ: công khai, bầu cử. Phản dân chủ: chuyên quyền, đề cao cưỡng chế {143}']) +
      tip('Chính thể = <b>ngang</b>. Cấu trúc = <b>dọc</b>. Chế độ chính trị = <b>cách làm</b>.')],
    ['Ý 3: bộ máy thể hiện hình thức và tác động trở lại', '<ul><li><b>Thể hiện:</b> muốn biết chính thể của một nước, phải xem quyền lực tối cao trao cho cơ quan nào, cơ quan đó lập ra bằng cách nào và quan hệ với cơ quan khác ra sao. Tức là phải nhìn vào bộ máy. {137–138}</li><li><b>Bảo đảm:</b> bộ máy hoạt động đúng thì hình thức có thực chất. Bộ máy lạm quyền thì nền dân chủ chỉ còn trên giấy.</li><li><b>Làm biến đổi:</b> quyền lập pháp chuyển từ vua sang nghị viện thì quân chủ tuyệt đối thành quân chủ hạn chế {145}. Sách cũng nêu xu hướng chung: quyền lực tối cao chuyển từ một người sang nhiều người, từ cha truyền con nối sang bầu cử. {118}</li></ul>'],
    ['Ý 4: không đồng nhất', tb(['', 'Hình thức nhà nước', 'Bộ máy nhà nước'],
        ['Trả lời', 'Quyền lực được tổ chức, thực hiện <b>theo cách nào</b>?', '<b>Những cơ quan nào</b> thực hiện quyền lực?'],
        ['Tính chất', 'Cách thức, phương pháp', 'Thiết chế cụ thể: cơ quan, con người'],
        ['Mức thay đổi', 'Tương đối ổn định', 'Linh hoạt hơn: lập, sáp nhập, giải thể cơ quan']) +
      '<p>Cùng là cộng hoà nhưng bộ máy Mỹ và Pháp khác nhau {123, 150, 152}. Lí do là cả hai còn chịu chi phối của điều kiện kinh tế - xã hội, tương quan giai cấp, truyền thống dân tộc. {120, 143}</p>'],
    ['Liên hệ Việt Nam', tb(['Hình thức', 'Quy định bộ máy như thế nào'],
        ['Cộng hoà dân chủ nhân dân', 'Quốc hội do dân bầu là cơ quan quyền lực cao nhất, bầu Chủ tịch nước, Thủ tướng, giám sát tối cao {132, 158}'],
        ['Nhà nước đơn nhất', 'Một hệ thống cơ quan và một hệ thống pháp luật; địa phương phục tùng trung ương {159}'],
        ['Chế độ dân chủ', 'Quốc hội và Hội đồng nhân dân do bầu cử; "dân biết, dân bàn, dân kiểm tra" {159}']) +
      upd('Sách ghi chính quyền địa phương có <b>ba cấp</b> tỉnh, huyện, xã {159}. Nghị quyết 203/2025/QH15 sửa Hiến pháp đã chuyển sang <b>hai cấp</b> và chấm dứt cấp huyện từ 1/7/2025. Đây là ví dụ hay cho ý 4: bộ máy thay đổi nhưng Việt Nam vẫn là nhà nước đơn nhất. Sách cũng ghi mỗi nước có thể tổ chức 2, 3, thậm chí 4 cấp chính quyền địa phương {115}.')],
    ['Đọc thêm: nguyên tắc tổ chức bộ máy', '<p>Phần này chỉ để bổ sung cho ý 2, không phải trọng tâm của đề. Mỗi hình thức thường đi cùng một nguyên tắc tổ chức bộ máy.</p>' + tb(['Nguyên tắc', 'Nội dung chính', 'Gắn với hình thức'],
        ['Tập quyền', 'Quyền lực tập trung vào cơ quan quyền lực cao nhất {121}', 'Nhà nước xã hội chủ nghĩa trước đây'],
        ['Phân quyền', 'Chia lập pháp, hành pháp, tư pháp cho các cơ quan khác nhau, kiềm chế đối trọng {122–123}', 'Cứng rắn: Mỹ. Mềm dẻo: Anh, Đức. Hỗn hợp: Pháp, Nga {123}']) +
      '<p>Việt Nam: quyền lực nhà nước là thống nhất, có sự phân công, phối hợp, kiểm soát giữa các cơ quan (khoản 3 Điều 2 Hiến pháp 2013). {124}</p>'],
  ],
  o: ['Mở bài: nêu ngắn hai khái niệm, khẳng định ngay hai bên thống nhất, tác động qua lại nhưng không đồng nhất.', 'Ý 1, thống nhất: cùng gắn với tổ chức và thực hiện quyền lực nhà nước.', 'Ý 2, hình thức quy định bộ máy (viết dài nhất): chính thể theo chiều ngang, cấu trúc theo chiều dọc, chế độ chính trị là cách hoạt động; mỗi ý một ví dụ.', 'Ý 3, bộ máy thể hiện hình thức, bảo đảm cho hình thức và có thể làm hình thức biến đổi.', 'Ý 4, không đồng nhất: bộ máy đổi mà hình thức có thể giữ nguyên.', 'Liên hệ Việt Nam: cộng hoà, đơn nhất, dân chủ thể hiện trong bộ máy; bỏ cấp huyện vẫn là đơn nhất.', 'Kết: hoàn thiện bộ máy phải phù hợp với hình thức nhà nước đã chọn.'],
  f: [
    ['Nói ngắn gọn, hình thức nhà nước và bộ máy nhà nước quan hệ với nhau thế nào?', 'Thống nhất và tác động qua lại nhưng không đồng nhất. Hình thức quy định cách tổ chức bộ máy. Bộ máy là nơi hình thức được thể hiện, và khi thay đổi đủ lớn thì làm hình thức thay đổi theo.'],
    ['Vì sao nói hình thức quy định cách tổ chức bộ máy?', 'Vì mỗi yếu tố của hình thức quy định một mặt của bộ máy. Chính thể: các cơ quan tối cao và quan hệ giữa chúng. Cấu trúc: quan hệ trung ương và địa phương. Chế độ chính trị: phương pháp hoạt động. Ví dụ, nhà nước liên bang phải có nhiều hệ thống cơ quan, nhà nước đơn nhất chỉ có một. (dựa vào tr. 137, 141)'],
    ['Bộ máy tác động trở lại hình thức ra sao? Cho ví dụ.', 'Khi quyền lực được phân lại giữa các cơ quan, hình thức có thể đổi. Ví dụ quyền lập pháp chuyển từ vua sang nghị viện thì quân chủ tuyệt đối thành quân chủ hạn chế. (dựa vào tr. 145)'],
    ['Bỏ cấp huyện có làm đổi hình thức cấu trúc của Việt Nam không?', 'Không. Chỉ số cấp chính quyền thay đổi. Việt Nam vẫn là nhà nước đơn nhất: một chủ quyền, một hệ thống pháp luật, địa phương không có chủ quyền riêng. Điều này chứng minh bộ máy và hình thức không đồng nhất. (đối chiếu đặc điểm đơn nhất, tr. 141)'],
    ['Cùng là cộng hoà mà bộ máy Mỹ và Pháp khác nhau, vì sao?', 'Vì khác dạng chính thể cụ thể. Mỹ là cộng hoà tổng thống, không có thủ tướng. Pháp là cộng hoà hỗn hợp, có cả tổng thống và thủ tướng. Dạng chính thể khác thì cơ quan tối cao cũng tổ chức khác. (tr. 123, 150, 152)'],
  ],
  c: [
    ['Mối quan hệ giữa hình thức và bộ máy nhà nước, tóm trong 4 ý?', 'Thống nhất; hình thức quy định bộ máy; bộ máy thể hiện hình thức và tác động trở lại; không đồng nhất.'],
    ['Vì sao hai bên thống nhất với nhau?', 'Vì cùng gắn với việc tổ chức và thực hiện quyền lực nhà nước.'],
    ['Hình thức nhà nước là gì, gồm mấy yếu tố?', 'Cách thức tổ chức quyền lực nhà nước và phương pháp thực hiện quyền lực đó. 3 yếu tố: chính thể, cấu trúc, chế độ chính trị.'],
    ['Bộ máy nhà nước là gì?', 'Hệ thống cơ quan nhà nước từ trung ương tới địa phương, tổ chức và hoạt động theo pháp luật để thực hiện chức năng, nhiệm vụ của nhà nước.'],
    ['Chính thể quy định mặt nào của bộ máy?', 'Chiều ngang: các cơ quan tối cao, cách thành lập và quan hệ giữa chúng.'],
    ['Cấu trúc quy định mặt nào của bộ máy?', 'Chiều dọc: số hệ thống cơ quan, quan hệ trung ương và địa phương.'],
    ['Chế độ chính trị quy định mặt nào của bộ máy?', 'Phương pháp hoạt động: dân chủ hay phản dân chủ.'],
    ['Ví dụ cho thấy hai bên không đồng nhất?', 'Việt Nam bỏ cấp huyện từ 1/7/2025: bộ máy đổi nhưng vẫn là nhà nước đơn nhất.'],
  ],
  q: [
    ['Quan hệ đúng nhất giữa hình thức nhà nước và bộ máy nhà nước là:', ['Thống nhất, tác động qua lại nhưng không đồng nhất', 'Đồng nhất, chỉ là hai tên gọi của cùng một khái niệm', 'Độc lập, mỗi bên phát triển mà không ảnh hưởng bên kia', 'Một chiều, chỉ bộ máy tác động đến hình thức nhà nước'], 'Hình thức là cách tổ chức quyền lực, bộ máy là hệ thống cơ quan thực hiện.', '111, 137'],
    ['Hình thức nhà nước và bộ máy nhà nước thống nhất với nhau vì:', ['Cùng gắn với tổ chức và thực hiện quyền lực nhà nước', 'Cùng gồm ba bộ phận là lập pháp, hành pháp và tư pháp', 'Luôn thay đổi cùng nhau vào một thời điểm', 'Cùng do một cơ quan nhà nước ở trung ương lập ra'], 'Hình thức là cách tổ chức quyền lực, các cơ quan trong bộ máy là nơi sử dụng quyền lực đó.', '112, 137'],
    ['Yếu tố nào quyết định có bao nhiêu hệ thống chính quyền song song?', ['Hình thức cấu trúc nhà nước', 'Hình thức chính thể', 'Chế độ chính trị', 'Kiểu nhà nước'], 'Đơn nhất có một hệ thống, liên bang có nhiều hệ thống.', '141'],
    ['Bộ máy của một nước không có chức thủ tướng, tổng thống đứng đầu chính phủ. Điều này phản ánh trực tiếp:', ['Hình thức chính thể', 'Hình thức cấu trúc', 'Chế độ chính trị', 'Chức năng đối ngoại'], 'Đây là tổ chức quyền lực theo chiều ngang ở cấp tối cao.', '137, 150'],
    ['Nhà nước liên bang có nhiều hệ thống cơ quan, nhà nước đơn nhất chỉ có một. Ví dụ này chứng minh:', ['Hình thức quy định cách tổ chức bộ máy', 'Bộ máy và hình thức là một khái niệm', 'Bộ máy được lập ra không phụ thuộc hình thức', 'Chế độ chính trị quyết định số cấp chính quyền'], 'Hình thức cấu trúc khác nhau nên bộ máy tổ chức khác nhau theo chiều dọc.', '141'],
    ['Quyền lập pháp chuyển từ nhà vua sang nghị viện, quân chủ tuyệt đối thành quân chủ hạn chế. Ví dụ này chứng minh:', ['Thay đổi trong bộ máy có thể làm đổi hình thức', 'Hình thức nhà nước giữ nguyên dù bộ máy thay đổi', 'Bộ máy chỉ phụ thuộc vào điều kiện kinh tế', 'Chính thể không liên quan đến các cơ quan tối cao'], 'Đây là chiều tác động trở lại của bộ máy đối với hình thức.', '145'],
    ['Việt Nam bỏ cấp huyện từ 1/7/2025 nhưng vẫn là nhà nước đơn nhất. Điều này cho thấy:', ['Bộ máy có thể đổi mà hình thức vẫn giữ nguyên', 'Đổi số cấp là đổi hình thức cấu trúc', 'Hình thức không liên quan đến bộ máy', 'Việt Nam đã chuyển sang liên bang'], 'Sách in năm 2024 còn ghi ba cấp. Số cấp thay đổi, còn chủ quyền và hệ thống pháp luật vẫn là một.', '141, 159'],
    ['Muốn xác định hình thức chính thể của một nước, cần xem:', ['Cơ quan nắm quyền lực tối cao, cách lập và quan hệ với cơ quan khác', 'Số tỉnh, số xã và diện tích lãnh thổ', 'Số lượng luật được ban hành mỗi năm', 'Quan hệ ngoại giao với các nước khác'], 'Phải nhìn vào bộ máy mới thấy chính thể, vì bộ máy là nơi hình thức được thể hiện.', '137–138'],
  ],
},
{
  t: 'Hình thức pháp luật',
  full: 'Các hình thức pháp luật, yếu tố nào quyết định đến hình thức của pháp luật',
  pg: 'tr. 295–322',
  core: 'Pháp luật tồn tại dưới 3 hình thức chính: <b>tập quán pháp, tiền lệ pháp, văn bản quy phạm pháp luật</b>. Nội dung pháp luật và điều kiện kinh tế - xã hội quyết định hình thức nào giữ vị trí chủ yếu.',
  s: [
    ['Trả lời thẳng câu hỏi', tb(['Đề hỏi', 'Trả lời ngắn'],
        ['Các hình thức pháp luật', '3 hình thức chủ yếu {295–296}: <b>tập quán pháp</b> {298}, <b>tiền lệ pháp</b> {299}, <b>văn bản quy phạm pháp luật</b> {301}'],
        ['Yếu tố nào quyết định hình thức pháp luật', '<b>Sâu xa:</b> điều kiện kinh tế - xã hội, thông qua nội dung pháp luật. <b>Trực tiếp:</b> ý chí và nhu cầu quản lí của nhà nước. <b>Ảnh hưởng thêm:</b> truyền thống, trình độ lập pháp, hội nhập <i>(phần tổng hợp)</i>'])],
    ['Hình thức pháp luật là gì?', '<ul><li><b>Hình thức bên trong:</b> cơ cấu, sự liên kết giữa các bộ phận của pháp luật (hệ thống pháp luật).</li><li><b>Hình thức bên ngoài:</b> dáng vẻ bề ngoài, dạng tồn tại của pháp luật trong thực tế. Đây là nghĩa dùng trong chủ đề này. {295}</li></ul>' +
      tb(['', 'Hình thức pháp luật', 'Nguồn của pháp luật'],
        ['Hiểu là', 'Dạng tồn tại của pháp luật', 'Mọi yếu tố chứa đựng hoặc cung cấp căn cứ pháp lí {296–297}'],
        ['Phạm vi', 'Tập quán pháp, tiền lệ pháp, văn bản quy phạm pháp luật', 'Rộng hơn: thêm đạo đức, hợp đồng, học thuyết... {297–298}']) +
      '<p>Lưu ý: cũng có quan điểm cho rằng hai khái niệm này là một. {297}</p>'],
    ['Khái niệm từng hình thức', '<p><b>1. Tập quán pháp</b></p>' + def('Tập quán pháp là những tập quán của cộng đồng được nhà nước thừa nhận, nâng lên thành pháp luật. {298}') +
      '<p>Nhà nước thừa nhận bằng cách: lập danh mục tập quán; viện dẫn tập quán trong luật thành văn; áp dụng tập quán để giải quyết vụ việc. Thường chỉ thừa nhận tập quán không trái đạo đức xã hội và trật tự công cộng. {299}</p>' +
      '<p><b>2. Tiền lệ pháp</b></p>' + def('Tiền lệ pháp là những bản án, quyết định của chủ thể có thẩm quyền khi giải quyết các vụ việc cụ thể, được nhà nước thừa nhận có chứa đựng khuôn mẫu để giải quyết các vụ việc khác tương tự. {299}') +
      '<p>Ngày nay thường do toà án tạo ra nên gọi là án lệ. Có 2 loại: án lệ tạo ra quy phạm, nguyên tắc mới; án lệ hình thành khi toà giải thích luật thành văn. {300–301}</p>' +
      '<p><b>3. Văn bản quy phạm pháp luật</b></p>' + def('Văn bản quy phạm pháp luật là văn bản do các chủ thể có thẩm quyền ban hành theo trình tự, thủ tục, hình thức do pháp luật quy định, trong đó có chứa đựng các quy tắc xử sự chung để điều chỉnh các mối quan hệ xã hội. {301}') +
      '<p>Gồm văn bản luật (do cơ quan lập pháp ban hành) và văn bản dưới luật. Hiến pháp có hiệu lực cao nhất. {302}</p>'],
    ['So sánh 3 hình thức', tb(['Tiêu chí', 'Tập quán pháp', 'Tiền lệ pháp (án lệ)', 'Văn bản quy phạm pháp luật'],
        ['Là gì?', 'Tập quán cộng đồng được nhà nước thừa nhận, nâng thành pháp luật {298}', 'Bản án, quyết định giải quyết vụ việc cụ thể, được thừa nhận làm khuôn mẫu cho vụ việc tương tự {299}', 'Văn bản do chủ thể có thẩm quyền ban hành, chứa quy tắc xử sự chung {301}'],
        ['Hình thành', 'Từ thói quen ứng xử', 'Từ hoạt động giải quyết vụ việc', 'Từ hoạt động ban hành theo thủ tục chặt chẽ'],
        ['Ưu điểm', 'Gần gũi, thống nhất ý chí nhà nước với cộng đồng {298}', 'Linh hoạt, hợp lí, sát thực tiễn {301}', 'Chính xác, rõ ràng, minh bạch, dễ sửa, dễ phổ biến, dễ thống nhất {302}'],
        ['Hạn chế', 'Không xác định, tản mạn, thiếu thống nhất {299}', 'Thủ tục áp dụng phức tạp, đòi hỏi hiểu biết pháp luật sâu {301}', 'Có thể có khoảng trống, cần nguồn khác bổ sung {299}'],
        ['Vị trí', 'Xuất hiện sớm nhất, nay là nguồn bổ sung {299}', 'Nguồn chủ yếu ở nhiều quốc gia {301}', 'Quan trọng bậc nhất {301}']) +
      trap('Tập quán <b>không tự động</b> là tập quán pháp. Phải được nhà nước thừa nhận, nhờ đó có tính bắt buộc và cưỡng chế. {298}') +
      '<p><b>Ví dụ án lệ:</b> vụ Donoghue kiện Stevenson (con ốc sên trong chai bia gừng, 1932). Từ đó hình thành nguyên tắc nhà sản xuất có lỗi bất cẩn gây thiệt hại cho người tiêu dùng thì phải bồi thường. {300}</p>'],
    ['Yếu tố nào quyết định hình thức pháp luật?', mine('Sách không gom thành một mục. Các yếu tố dưới đây rút từ nhiều đoạn, phần kết luận là lập luận.') +
      steps(
        ['Nội dung pháp luật và điều kiện kinh tế - xã hội', 'Yếu tố quyết định sâu xa. Hình thức là cái chứa đựng nội dung {295}. Xã hội phức tạp cần quy tắc rõ, thống nhất, nên văn bản quy phạm pháp luật dần chiếm ưu thế {299}.'],
        ['Ý chí và nhu cầu quản lí của nhà nước', 'Yếu tố trực tiếp. Tập quán, bản án chỉ thành pháp luật khi nhà nước thừa nhận. {298–299}'],
        ['Truyền thống pháp luật, lịch sử, văn hoá', 'Có nước coi văn bản quy phạm pháp luật là nguồn chủ yếu, có nước thì không. {302}'],
        ['Trình độ, điều kiện lập pháp', 'Khi chưa có nhu cầu hoặc điều kiện xây dựng luật thành văn, nhà nước dùng tập quán. {298}'],
        ['Hội nhập quốc tế', 'Điều ước quốc tế ngày càng được coi là nguồn cơ bản. {297}']) +
      '<p><b>Câu chốt:</b> điều kiện kinh tế - xã hội, thông qua nội dung pháp luật, quyết định hình thức pháp luật; nhà nước là chủ thể trực tiếp lựa chọn hình thức đó. Hình thức cũng tác động lại: hình thức phù hợp giúp nội dung đi vào đời sống.</p>'],
    ['Ở Việt Nam', '<ul><li><b>Văn bản quy phạm pháp luật:</b> nguồn chủ yếu, quan trọng nhất. Hiến pháp có hiệu lực cao nhất. Văn bản luật do Quốc hội ban hành, còn lại là văn bản dưới luật. {306, 312}</li><li><b>Tập quán pháp:</b> chính thức thừa nhận từ Bộ luật Dân sự 1995. {312–313}</li><li><b>Án lệ:</b> chính thức thừa nhận từ Luật Tổ chức Toà án nhân dân 2014. {306, 314}</li><li><b>Nguồn khác:</b> điều ước quốc tế, đạo đức xã hội, hợp đồng, pháp luật nước ngoài. {314–316}</li></ul>' +
      '<p><b>Thứ tự trong lĩnh vực dân sự</b> {314}: quy định trực tiếp → thoả thuận của các bên → tập quán → quy định điều chỉnh vụ việc tương tự → nguyên tắc chung → án lệ.</p>' +
      '<p><b>Hiệu lực của văn bản</b> xét theo ba mặt: thời gian, không gian, đối tượng tác động. {316}</p>' +
      upd('Sách dẫn Luật Ban hành văn bản quy phạm pháp luật 2015. Luật này đã được thay bằng Luật số 64/2025/QH15, sửa đổi bởi Luật số 87/2025/QH15. Hệ thống văn bản hiện hành không còn văn bản của cấp huyện (văn bản cũ có quy định chuyển tiếp). Nếu cần kể tên từng loại văn bản, hãy xem Điều 4 của luật mới thay vì chép danh sách ở tr. 307–308.')],
  ],
  o: ['Mở bài: khái niệm hình thức pháp luật; phân biệt bên trong, bên ngoài.', 'Tập quán pháp: khái niệm, cách hình thành, ưu và nhược.', 'Tiền lệ pháp: khái niệm, hai loại án lệ, ưu và nhược.', 'Văn bản quy phạm pháp luật: khái niệm, vì sao quan trọng bậc nhất.', 'Yếu tố quyết định: kinh tế - xã hội và nội dung (sâu xa), ý chí nhà nước (trực tiếp), truyền thống, trình độ lập pháp, hội nhập.', 'Liên hệ Việt Nam: vị trí của từng hình thức.', 'Kết: kết hợp các hình thức, lấy văn bản quy phạm pháp luật làm chủ yếu.'],
  f: [
    ['Vì sao Việt Nam cần thêm án lệ khi đã có văn bản?', 'Vì văn bản không dự liệu hết tình huống. Án lệ giúp giải thích, áp dụng thống nhất quy định thành văn và tăng tính thuyết phục của phán quyết. (tr. 314)'],
    ['Có mấy loại án lệ?', 'Hai: án lệ tạo ra quy phạm, nguyên tắc mới (loại cơ bản) và án lệ hình thành khi toà giải thích quy định thành văn. (tr. 300–301)'],
    ['Luật và án lệ mâu thuẫn thì theo cái nào?', 'Pháp luật các nước thường ưu tiên văn bản quy phạm pháp luật, kể cả ở Anh, Mỹ khi nghị viện đã ban hành luật. (tr. 303)'],
  ],
  c: [
    ['3 hình thức pháp luật cơ bản?', 'Tập quán pháp; tiền lệ pháp (án lệ); văn bản quy phạm pháp luật.'],
    ['Khi nào tập quán trở thành tập quán pháp?', 'Khi được nhà nước thừa nhận, nâng lên thành pháp luật.'],
    ['Tiền lệ pháp là gì?', 'Bản án, quyết định của chủ thể có thẩm quyền khi giải quyết vụ việc cụ thể, được nhà nước thừa nhận có khuôn mẫu cho các vụ việc tương tự.'],
    ['Ưu điểm của văn bản quy phạm pháp luật?', 'Chính xác, rõ ràng, minh bạch; dễ ban hành, sửa đổi, phổ biến, áp dụng; dễ bảo đảm thống nhất.'],
    ['Hạn chế của tập quán pháp?', 'Không xác định, tản mạn, thiếu thống nhất.'],
    ['Nguồn và hình thức pháp luật, cái nào rộng hơn?', 'Nguồn rộng hơn: còn gồm đạo đức, học thuyết, hợp đồng... (theo một quan điểm nêu trong sách).'],
    ['Việt Nam thừa nhận án lệ, tập quán pháp từ khi nào?', 'Tập quán pháp: Bộ luật Dân sự 1995. Án lệ: Luật Tổ chức Toà án nhân dân 2014.'],
    ['Yếu tố quyết định sâu xa đến hình thức pháp luật?', 'Điều kiện kinh tế - xã hội, thông qua nội dung pháp luật.'],
  ],
  q: [
    ['Ba hình thức pháp luật cơ bản là:', ['Tập quán pháp, tiền lệ pháp, văn bản quy phạm pháp luật', 'Hiến pháp, bộ luật, luật, nghị định và thông tư của các cơ quan', 'Quy phạm đạo đức, tín điều tôn giáo và quy định pháp luật', 'Luật công, luật tư và luật quốc tế'], 'Hiến pháp, luật, nghị định đều là các loại văn bản quy phạm pháp luật.', '296'],
    ['Tập quán trở thành tập quán pháp khi:', ['Được nhà nước thừa nhận, nâng lên thành pháp luật', 'Được cộng đồng áp dụng liên tục trong nhiều thế hệ', 'Được ghi vào hương ước và mọi người trong làng làm theo', 'Được đa số người dân yêu thích'], 'Quan trọng là quyền lực nhà nước được đưa vào tập quán đó.', '298'],
    ['Hình thức nào xuất hiện sớm nhất?', ['Tập quán pháp', 'Văn bản quy phạm pháp luật', 'Tiền lệ pháp', 'Điều ước quốc tế'], 'Tập quán pháp phổ biến từ khi chưa có pháp luật thành văn.', '299'],
    ['Ưu điểm nổi bật của án lệ là:', ['Linh hoạt, phù hợp với thực tiễn cuộc sống', 'Đơn giản, ai cũng tự áp dụng được', 'Không cần cơ quan nào thừa nhận', 'Có hiệu lực cao hơn hiến pháp'], 'Hạn chế của án lệ chính là thủ tục áp dụng phức tạp.', '301'],
    ['Vì sao văn bản quy phạm pháp luật được coi là hình thức quan trọng hàng đầu?', ['Rõ ràng, minh bạch, dễ bảo đảm thống nhất', 'Không bao giờ có khoảng trống', 'Ra đời sớm nhất trong lịch sử', 'Mọi nước đều chỉ dùng hình thức này'], 'Văn bản vẫn có thể có khoảng trống, nên cần tập quán, án lệ bổ sung.', '299, 302'],
    ['Yếu tố có ý nghĩa quyết định sâu xa đến hình thức pháp luật là:', ['Điều kiện kinh tế - xã hội và nội dung pháp luật', 'Trình độ và sở thích của người soạn thảo văn bản luật', 'Diện tích lãnh thổ quốc gia', 'Số lượng toà án và thẩm phán trong nước'], 'Hình thức chứa đựng nội dung, mà nội dung bắt nguồn từ điều kiện kinh tế - xã hội.', '295, 297'],
    ['Việt Nam chính thức thừa nhận án lệ từ:', ['Luật Tổ chức Toà án nhân dân 2014', 'Bộ luật Dân sự 1995', 'Hiến pháp 1980', 'Bộ luật Hình sự 1999'], 'Bộ luật Dân sự 1995 là mốc của tập quán pháp.', '306, 312'],
    ['Hai bên tranh chấp dân sự, luật không quy định, hai bên cũng không thoả thuận. Căn cứ được xét tiếp theo là:', ['Tập quán, nếu không trái nguyên tắc cơ bản', 'Án lệ, vì án lệ luôn đứng trước tập quán', 'Ý kiến riêng của thẩm phán', 'Từ chối giải quyết vụ việc'], 'Thứ tự: quy định trực tiếp, thoả thuận, tập quán, quy định tương tự, nguyên tắc chung, án lệ.', '313–314'],
    ['Văn bản nào là "văn bản luật" theo cách phân loại của sách?', ['Bộ luật Dân sự do Quốc hội ban hành', 'Nghị định của Chính phủ', 'Thông tư của Bộ trưởng', 'Pháp lệnh của Uỷ ban thường vụ Quốc hội'], 'Văn bản luật do Quốc hội ban hành; pháp lệnh, nghị định, thông tư là văn bản dưới luật.', '312'],
  ],
},
{
  t: 'Cơ cấu và phân loại quy phạm pháp luật',
  full: 'Cơ cấu của quy phạm pháp luật và phân loại quy phạm pháp luật',
  pg: 'tr. 324–339',
  core: 'Một quy phạm thường đọc theo mẫu: <b>Nếu</b> (giả định) … <b>thì</b> (quy định) … <b>còn nếu khác thì</b> (chế tài).',
  s: [
    ['Trả lời thẳng câu hỏi', tb(['Đề hỏi', 'Trả lời ngắn'],
        ['Cơ cấu của quy phạm pháp luật', '3 bộ phận: <b>giả định</b> (ai, khi nào, điều kiện nào) {330}, <b>quy định</b> (được, không được, phải làm gì) {332}, <b>chế tài</b> (vi phạm thì chịu gì) {333}. Ngoài ra có thể có biện pháp tác động khác {335}'],
        ['Phân loại quy phạm pháp luật', '5 căn cứ {338–339}: đối tượng, phương pháp điều chỉnh; hình thức mệnh lệnh; cách thức xử sự; nội dung, tác dụng; tính chất lĩnh vực quan hệ xã hội'])],
    ['Quy phạm pháp luật là gì?', def('Quy phạm pháp luật là quy tắc xử sự chung do nhà nước đặt ra hoặc thừa nhận và bảo đảm thực hiện để điều chỉnh quan hệ xã hội theo những định hướng và nhằm đạt được những mục đích nhất định. {328}') +
      '<p>Khác với quy phạm đạo đức, tập quán: do nhà nước ban hành và bảo đảm thực hiện bằng quyền lực nhà nước. {327–328}</p><p><b>Đặc điểm</b> {326–328}: là khuôn mẫu cho hành vi; mang tính chung, không dành cho một người cụ thể; là kết quả hoạt động có lí trí và ý chí; được dùng nhiều lần cho đến khi bị thay đổi hoặc mất hiệu lực; là tiêu chuẩn đánh giá hành vi hợp pháp hay không; do nhà nước ban hành và bảo đảm thực hiện; thể hiện hai mặt cho phép và bắt buộc.</p>'],
    ['3 bộ phận của quy phạm', '<ul><li><b>Giả định:</b> bộ phận nêu lên những tình huống (hoàn cảnh, điều kiện) có thể xảy ra trong đời sống mà quy phạm sẽ tác động đối với những chủ thể nhất định. {330}</li><li><b>Quy định:</b> bộ phận nêu lên những cách xử sự mà chủ thể được, không được hoặc buộc phải thực hiện khi gặp tình huống đã nêu ở giả định. {332}</li><li><b>Chế tài:</b> bộ phận quy định các biện pháp cưỡng chế mang tính trừng phạt mà nhà nước dự kiến có thể áp dụng với chủ thể vi phạm. {333}</li></ul>' + tb(['Bộ phận', 'Trả lời câu hỏi', 'Vai trò'],
        ['<mark class="a">Giả định</mark>', 'Ai? Khi nào? Trong hoàn cảnh, điều kiện nào?', 'Nêu phạm vi tác động. Không thể thiếu {330}'],
        ['<mark class="b">Quy định</mark>', 'Được làm gì? Không được làm gì? Phải làm gì, làm thế nào?', 'Phần cốt lõi, thể hiện ý chí nhà nước {332}'],
        ['<mark class="c">Chế tài</mark>', 'Làm sai thì chịu hậu quả gì?', 'Bảo đảm quy định được thực hiện {333–334}']) +
      tip('<b>Ai, khi nào</b> → giả định. <b>Phải làm gì</b> → quy định. <b>Không làm thì sao</b> → chế tài.') +
      '<p>Các nhà khoa học chưa thống nhất về cơ cấu: có ý kiến cho rằng có 3 bộ phận, có ý kiến chỉ 2. {329}</p>'],
    ['Tập bóc tách quy phạm', `<div class="ex"><p><mark class="a">Tổ chức, cá nhân sử dụng đất nông nghiệp vào sản xuất nông nghiệp</mark> <mark class="b">thì phải nộp thuế nông nghiệp</mark>.</p><small>Giả định + quy định. {330, 332}</small></div>
<div class="ex"><p><mark class="a">Tổ chức, cá nhân gây ô nhiễm môi trường, làm suy kiệt tài nguyên thiên nhiên và suy giảm đa dạng sinh học</mark>, <mark class="c">thì bị phạt cảnh cáo và có trách nhiệm khắc phục, bồi thường thiệt hại</mark>.</p><small>Giả định + chế tài. {333–334}</small></div>
<div class="ex"><p><mark class="a">Mọi người</mark> <mark class="b">có quyền tự do kinh doanh trong những ngành nghề mà pháp luật không cấm</mark>.</p><small>Điều 33 Hiến pháp 2013 (ví dụ ngoài sách). Quy phạm cho phép, không nêu chế tài.</small></div>
<div class="ex"><p><mark class="a">Người nào thấy người khác đang ở trong tình trạng nguy hiểm đến tính mạng, tuy có điều kiện mà không cứu giúp dẫn đến hậu quả người đó chết</mark>, <mark class="c">thì bị phạt cảnh cáo, phạt cải tạo không giam giữ đến 02 năm hoặc phạt tù từ 03 tháng đến 02 năm</mark>.</p><small>Khoản 1 Điều 132 Bộ luật Hình sự 2015 (ví dụ ngoài sách). Quy định được hiểu ngầm: phải cứu giúp.</small></div>` +
      trap('Chữ "thì" không luôn báo hiệu quy định. Sau "thì" là hình phạt thì đó là chế tài.')],
    ['Chi tiết từng bộ phận', '<p><b>Yêu cầu với từng bộ phận:</b> giả định phải rõ ràng, chính xác, sát thực tế, dự kiến được tối đa tình huống {331}; quy định phải chính xác, chặt chẽ {332}; chế tài phải phù hợp, không quá nặng hoặc quá nhẹ {334}.</p><ul><li><b>Giả định</b> đơn giản (một hoàn cảnh) hoặc phức tạp (nhiều hoàn cảnh); nêu bằng cách liệt kê hoặc loại trừ. {331–332}</li><li><b>Quy định</b> có thể nêu một cách xử sự bắt buộc, nhiều cách để chọn, hoặc cho các bên tự thoả thuận. {333}</li><li><b>Chế tài</b> thường chia: hình sự, hành chính, kỉ luật, dân sự. Có loại <b>cố định</b> (nêu chính xác biện pháp) và <b>không cố định</b> (nêu nhiều biện pháp hoặc khung thấp nhất, cao nhất). {334}</li><li><b>Biện pháp tác động khác</b> (không phải chế tài): bất lợi nhưng không trừng phạt, như tuyên bố hợp đồng vô hiệu; hỗ trợ, giúp đỡ; khen thưởng. {335}</li></ul>' +
      '<p><b>3 cách trình bày trong điều luật</b> {336–337}: trực tiếp trong điều luật; viện dẫn đến điều cụ thể; viện dẫn không cụ thể ("bị xử lí theo pháp luật"). Một điều luật có thể chứa nhiều quy phạm và trật tự các bộ phận có thể thay đổi.</p>'],
    ['Phân loại quy phạm pháp luật', tb(['Căn cứ', 'Các loại', 'Nhận ra bằng'],
        ['Đối tượng, phương pháp điều chỉnh', 'Hành chính, dân sự, hình sự...', 'Thuộc ngành luật nào {338}'],
        ['Hình thức mệnh lệnh', 'Dứt khoát; không dứt khoát; hướng dẫn', 'Một cách xử sự; được chọn; lời khuyên {338}'],
        ['Cách thức xử sự', 'Bắt buộc; cấm; cho phép', '"Phải"; "không được", "cấm"; "có quyền", "được" {338}'],
        ['Nội dung, tác dụng', 'Quy phạm nội dung; quy phạm hình thức (thủ tục)', 'Quyền, nghĩa vụ là gì; làm theo trình tự nào {339}'],
        ['Tính chất lĩnh vực', 'Công pháp; tư pháp', 'Có cơ quan nhà nước, lợi ích chung; giữa tư nhân, lợi ích riêng {339}']) +
      '<p><b>Ví dụ cho từng loại</b> (ngoài sách, trừ ví dụ thuế nông nghiệp):</p>' + tb(['Loại', 'Ví dụ'],
        ['Dứt khoát', 'Sử dụng đất nông nghiệp vào sản xuất nông nghiệp thì phải nộp thuế nông nghiệp {330}'],
        ['Không dứt khoát', 'Vợ chồng được chọn chế độ tài sản theo luật định hoặc theo thoả thuận'],
        ['Hướng dẫn', 'Nhà nước khuyến khích các bên tự hoà giải tranh chấp đất đai'],
        ['Bắt buộc', 'Người đi xe máy phải đội mũ bảo hiểm'],
        ['Cấm', 'Cấm kết hôn giả tạo'],
        ['Cho phép', 'Mọi người có quyền tự do kinh doanh trong những ngành nghề mà pháp luật không cấm'],
        ['Nội dung', 'Quy định về quyền thừa kế'],
        ['Hình thức (thủ tục)', 'Quy định về trình tự đăng kí kết hôn'],
        ['Công pháp', 'Quy định về xử phạt vi phạm hành chính'],
        ['Tư pháp', 'Quy định về hợp đồng mua bán giữa hai cá nhân']) +
      '<p>Một quy phạm có thể thuộc nhiều loại cùng lúc. Ví dụ quy phạm về nộp thuế: bắt buộc, dứt khoát, công pháp.</p>'],
  ],
  o: ['Mở bài: khái niệm quy phạm pháp luật, nêu vị trí "tế bào" tạo nên pháp luật.', 'Nêu ngắn các quan điểm khác nhau về cơ cấu.', 'Giả định: khái niệm, câu hỏi, vai trò, yêu cầu, ví dụ.', 'Quy định: khái niệm, vai trò cốt lõi, các dạng, ví dụ.', 'Chế tài: khái niệm, phân loại, ví dụ; các biện pháp tác động khác.', 'Cách trình bày quy phạm trong điều luật.', 'Phân loại theo 5 căn cứ, mỗi loại một ví dụ.', 'Kết: ý nghĩa với xây dựng, thực hiện và áp dụng pháp luật.'],
  f: [
    ['Quy phạm nào cũng phải có đủ 3 bộ phận trong một điều luật?', 'Không. Bộ phận có thể nằm ở điều khác, văn bản khác hoặc được viện dẫn. Theo sách, giả định là bộ phận không thể thiếu. (tr. 330, 336–337)'],
    ['Quy phạm pháp luật và điều luật có phải là một?', 'Không. Điều luật là hình thức thể hiện. Một điều luật có thể chứa nhiều quy phạm, và một quy phạm có thể nằm ở nhiều điều. (tr. 336–337)'],
    ['Tuyên bố hợp đồng vô hiệu có phải chế tài không?', 'Theo sách thì không: đó là biện pháp pháp lí bất lợi nhưng không mang tính trừng phạt. Cũng có quan điểm hiểu chế tài theo nghĩa rộng, gồm mọi biện pháp bảo đảm. (tr. 333, 335)'],
  ],
  c: [
    ['Công thức chung của quy phạm pháp luật?', 'Nếu (giả định) … thì (quy định) … còn nếu khác thì (chế tài).'],
    ['Giả định trả lời câu hỏi gì?', 'Ai? Khi nào? Trong hoàn cảnh, điều kiện nào?'],
    ['Quy định trả lời câu hỏi gì?', 'Được làm gì, không được làm gì, phải làm gì và làm như thế nào?'],
    ['Chế tài trả lời câu hỏi gì?', 'Vi phạm thì chịu hậu quả gì?'],
    ['Bộ phận nào là cốt lõi? Bộ phận nào không thể thiếu?', 'Quy định là cốt lõi. Giả định là không thể thiếu.'],
    ['Chế tài cố định và không cố định?', 'Cố định: nêu chính xác biện pháp. Không cố định: nêu nhiều biện pháp hoặc chỉ nêu mức thấp nhất, cao nhất.'],
    ['3 cách trình bày quy phạm trong điều luật?', 'Trực tiếp; viện dẫn đến điều cụ thể; viện dẫn không cụ thể.'],
    ['Phân loại theo cách thức xử sự?', 'Quy phạm bắt buộc; quy phạm cấm; quy phạm cho phép.'],
    ['Quy phạm nội dung và quy phạm hình thức?', 'Nội dung: xác định quyền, nghĩa vụ, trách nhiệm. Hình thức: xác định trình tự, thủ tục.'],
  ],
  q: [
    ['"Người điều khiển xe máy phải đội mũ bảo hiểm." Phần "người điều khiển xe máy" là:', ['Giả định', 'Quy định', 'Chế tài', 'Biện pháp tác động khác'], 'Trả lời câu hỏi "ai, trong hoàn cảnh nào".', '330'],
    ['Bộ phận được coi là cốt lõi của quy phạm pháp luật là:', ['Quy định', 'Giả định', 'Chế tài', 'Biện pháp khen thưởng'], 'Quy định thể hiện ý chí nhà nước với chủ thể.', '332'],
    ['"… thì bị phạt tù từ 03 tháng đến 02 năm" là chế tài:', ['Không cố định, vì chỉ nêu khung', 'Cố định, vì đã nêu con số', 'Dân sự, vì có thời hạn', 'Kỉ luật, vì hạn chế tự do'], 'Chế tài cố định phải nêu chính xác một biện pháp cụ thể.', '334'],
    ['"Công dân có quyền tự do đi lại và cư trú ở trong nước" là quy phạm:', ['Cho phép', 'Cấm', 'Bắt buộc', 'Hướng dẫn'], 'Từ "có quyền" cho biết chủ thể được tự chọn xử sự.', '338'],
    ['Quy định về trình tự khởi kiện tại toà án thuộc loại:', ['Quy phạm hình thức (thủ tục)', 'Quy phạm nội dung', 'Quy phạm hướng dẫn', 'Quy phạm tư pháp thuần tuý'], 'Quy phạm hình thức xác định trình tự, thủ tục thực hiện quyền, nghĩa vụ.', '339'],
    ['Biện pháp nào theo sách KHÔNG phải là chế tài?', ['Tuyên bố hợp đồng vô hiệu', 'Phạt cảnh cáo', 'Phạt tiền', 'Phạt tù'], 'Đây là biện pháp bất lợi nhưng không mang tính trừng phạt.', '334–335'],
    ['Nhận định đúng về quan hệ giữa quy phạm và điều luật:', ['Một điều luật có thể chứa nhiều quy phạm', 'Mỗi điều luật luôn chứa đúng một quy phạm', 'Điều luật nào cũng đủ ba bộ phận', 'Giả định luôn phải đứng đầu điều luật'], 'Trật tự và cách trình bày các bộ phận rất linh hoạt.', '336–337'],
    ['"Tổ chức, cá nhân vi phạm… thì bị xử lí theo pháp luật" là cách trình bày:', ['Viện dẫn không cụ thể', 'Viện dẫn cụ thể', 'Trực tiếp', 'Loại trừ'], 'Không nêu điều nào, văn bản nào.', '337'],
    ['Quy phạm nêu nhiều cách xử sự và cho chủ thể chọn là quy phạm:', ['Không dứt khoát', 'Dứt khoát', 'Hướng dẫn', 'Cấm'], 'Dứt khoát chỉ nêu một cách; hướng dẫn thường là lời khuyên.', '338'],
  ],
},
{
  t: 'Quan hệ pháp luật và sự kiện pháp lí',
  full: 'Thành phần của quan hệ pháp luật và sự kiện pháp lí, vai trò của sự kiện pháp lí',
  pg: 'tr. 385–403',
  core: 'Quan hệ pháp luật có <b>3 thành phần: chủ thể, nội dung, khách thể</b>. Sự kiện pháp lí <b>không phải thành phần thứ tư</b>, mà là điều kiện thực tế làm quan hệ đó phát sinh, thay đổi hoặc chấm dứt.',
  s: [
    ['Trả lời thẳng câu hỏi', tb(['Đề hỏi', 'Trả lời ngắn'],
        ['Thành phần của quan hệ pháp luật', '<b>Chủ thể</b> (ai tham gia), <b>nội dung</b> (quyền và nghĩa vụ), <b>khách thể</b> (lợi ích khiến các bên tham gia) {389}'],
        ['Thành phần của sự kiện pháp lí', 'Cần đủ 3 dấu hiệu: có <b>sự kiện thực tế</b>; được <b>pháp luật quy định</b>; làm <b>phát sinh, thay đổi hoặc chấm dứt</b> quan hệ pháp luật {402}. Có thể do <b>một</b> hoặc <b>nhiều</b> sự kiện tạo thành {403}'],
        ['Vai trò của sự kiện pháp lí', 'Cầu nối từ quy phạm sang quan hệ cụ thể; căn cứ xác định thời điểm quyền, nghĩa vụ phát sinh, thay đổi, chấm dứt {401–402}']) +
      trap('Đừng viết quan hệ pháp luật gồm "chủ thể, nội dung, khách thể và sự kiện pháp lí". Ba cái đầu nằm <b>bên trong</b> quan hệ. Sự kiện pháp lí nằm <b>bên ngoài</b>, tác động vào quan hệ.') +
      mine('Sách có mục "Thành phần của quan hệ pháp luật" nhưng không có mục "thành phần của sự kiện pháp lí", chỉ có khái niệm và phân loại. 3 dấu hiệu ở trên được tách ra từ định nghĩa tr. 402. Câu đề có thể chỉ muốn hỏi khái niệm và các loại sự kiện pháp lí, nên bài viết cần có cả hai. Nếu được, hãy hỏi lại thầy cô.')],
    ['Quan hệ pháp luật là gì?', def('Quan hệ pháp luật là quan hệ xã hội được pháp luật điều chỉnh trong đó các bên tham gia quan hệ pháp luật có các quyền và nghĩa vụ pháp lí được nhà nước bảo đảm thực hiện. {387}') +
      '<p><b>2 đặc điểm:</b> là quan hệ xã hội có ý chí (ý chí nhà nước và ý chí các bên); các bên có quyền, nghĩa vụ được nhà nước bảo đảm. {387–388}</p>'],
    ['Cách tìm 3 thành phần trong một tình huống', '<p>Chị A (25 tuổi) kí hợp đồng mua xe máy của anh B (30 tuổi) với giá 20 triệu đồng. Hỏi lần lượt 3 câu:</p>' +
      tb(['Câu hỏi', 'Thành phần', 'Trong ví dụ'],
        ['<b>Ai</b> tham gia?', 'Chủ thể', 'Chị A và anh B, đều có đủ năng lực chủ thể'],
        ['Mỗi bên <b>được làm gì, phải làm gì</b>?', 'Nội dung', 'A có quyền nhận xe, có nghĩa vụ trả tiền. B có quyền nhận tiền, có nghĩa vụ giao xe'],
        ['Họ tham gia <b>vì lợi ích gì</b>?', 'Khách thể', 'Quyền sở hữu tài sản {399}']) +
      '<p>Sau đó mới hỏi câu thứ tư, tách riêng: <b>việc gì xảy ra</b> khiến quan hệ này có thật? Đó là sự kiện pháp lí: hai bên giao kết hợp đồng.</p>' +
      '<p><b>Thử với tình huống khác:</b></p>' +
      tb(['Quan hệ', 'Chủ thể', 'Nội dung (ví dụ)', 'Khách thể', 'Sự kiện làm phát sinh'],
        ['Thuê nhà', 'Bên thuê, bên cho thuê', 'Bên thuê được dùng nhà, phải trả tiền thuê', 'Quyền sử dụng tài sản {400}', 'Giao kết hợp đồng thuê'],
        ['Lao động', 'Người lao động, người sử dụng lao động', 'Người lao động phải làm việc, được trả lương', 'Tiền lương, khối lượng công việc {399}', 'Giao kết hợp đồng lao động'],
        ['Vợ chồng', 'Vợ và chồng', 'Yêu thương, chăm sóc, cùng nuôi con', 'Lợi ích của vợ, chồng, có thể cả con cái {400}', 'Đăng kí kết hôn {402}'])],
    ['Thành phần 1: chủ thể', def('Chủ thể quan hệ pháp luật là cá nhân, tổ chức đáp ứng được các điều kiện do pháp luật quy định và tham gia vào quan hệ pháp luật. {389}') +
      '<p>Điều kiện đó gọi là <b>năng lực chủ thể</b> {390}, gồm hai phần:</p>' +
      tb(['', 'Năng lực pháp luật', 'Năng lực hành vi'],
        ['Là gì?', 'Khả năng <b>có</b> quyền, nghĩa vụ do nhà nước quy định {390}', 'Khả năng <b>tự mình</b> xác lập và thực hiện quyền, nghĩa vụ {391}'],
        ['Cá nhân có từ khi', 'Sinh ra, mất khi chết; mở rộng dần theo tuổi {393}', 'Đạt độ tuổi và điều kiện nhất định {393}'],
        ['Phụ thuộc', 'Quy định của nhà nước', 'Độ tuổi, khả năng nhận thức, sức khoẻ {391–392}'],
        ['Thiếu nó thì', 'Không thể là chủ thể', 'Vẫn là chủ thể nhưng phải qua người đại diện']) +
      trap('Năng lực pháp luật là <b>tiền đề</b> của năng lực hành vi. Có thể có năng lực pháp luật mà không có năng lực hành vi, nhưng không có chiều ngược lại {392}. Ví dụ: em bé 2 tuổi vẫn được thừa kế, thông qua người đại diện {391}.') +
      '<p><b>Các loại chủ thể</b> {392–396}: cá nhân (công dân, người nước ngoài, người không quốc tịch); pháp nhân; tổ chức không phải pháp nhân; nhà nước (chủ thể đặc biệt).</p>' +
      '<p><b>Năng lực hành vi dân sự ở Việt Nam</b> {393}: chưa đủ 6 tuổi: không có. Đủ 6 đến dưới 18: hạn chế, tham gia giao dịch nhỏ phục vụ sinh hoạt hằng ngày. Đủ 18: đầy đủ. <i>Sách trình bày giản lược; Bộ luật Dân sự 2015 (Điều 21) cho người từ đủ 15 đến dưới 18 tuổi tự thực hiện rộng hơn, và "hạn chế năng lực hành vi" trong luật là khái niệm riêng (Điều 24).</i></p>' +
      '<p><b>4 điều kiện của pháp nhân</b> {395}: thành lập hợp pháp; cơ cấu thống nhất, hoàn chỉnh; có tài sản độc lập và tự chịu trách nhiệm; nhân danh mình tham gia quan hệ pháp luật. Năng lực pháp luật và năng lực hành vi của pháp nhân phát sinh cùng lúc.</p>'],
    ['Thành phần 2: nội dung', '<p>Nội dung là <b>quyền và nghĩa vụ pháp lí</b> của các chủ thể. {396}</p>' +
      def('Quyền chủ thể là khả năng của chủ thể được xử sự theo những cách thức nhất định mà pháp luật cho phép. {397}') +
      def('Nghĩa vụ chủ thể là cách xử sự mà chủ thể buộc phải thực hiện theo quy định của pháp luật nhằm đáp ứng việc thực hiện quyền của chủ thể khác. {397}') +
      tb(['Quyền chủ thể: 3 khả năng {397}', 'Nghĩa vụ chủ thể: 3 sự cần thiết {398}'],
        ['Tự mình xử sự', 'Phải tiến hành một số hoạt động'],
        ['Yêu cầu bên kia thực hiện hoặc chấm dứt hành vi', 'Phải kiềm chế, không làm một số hoạt động'],
        ['Yêu cầu nhà nước bảo vệ khi bị xâm hại', 'Phải chịu trách nhiệm pháp lí khi làm sai']) +
      '<p>Quyền là <b>được</b> làm, nghĩa vụ là <b>phải</b> làm. Quyền của bên này tương ứng với nghĩa vụ của bên kia. {398}</p>'],
    ['Thành phần 3: khách thể', def('Khách thể của quan hệ pháp luật là yếu tố làm cho giữa các bên chủ thể có mối quan hệ pháp luật đối với nhau. {399}') +
      '<p>Hiểu đơn giản: <b>lợi ích</b> khiến các bên đến với nhau. Mua bán: quyền sở hữu. Thuê, mượn: quyền sử dụng. Một quan hệ có thể có nhiều khách thể. {399–400}</p>' +
      '<p><b>Ý nghĩa:</b> là động lực thúc đẩy quan hệ phát sinh, tồn tại hay chấm dứt {400}; là cơ sở để nhà làm luật quy định cách xử sự cho các bên. {400–401}</p>' +
      trap('Khách thể ở ví dụ mua xe là <b>quyền sở hữu tài sản</b>, không nên chỉ viết "chiếc xe".')],
    ['Sự kiện pháp lí: khái niệm và cấu tạo', def('Sự kiện pháp lí là sự kiện thực tế mà khi chúng xảy ra được pháp luật gắn với việc phát sinh, thay đổi hoặc chấm dứt quan hệ pháp luật. {402}') +
      '<p><b>Tách định nghĩa thành 3 dấu hiệu</b>, thiếu một thì không phải sự kiện pháp lí:</p>' +
      tb(['Dấu hiệu', 'Ví dụ kết hôn', 'Ví dụ không đủ'],
        ['<b>1. Sự kiện thực tế:</b> đã xảy ra trong đời sống', 'Hai người đã được đăng kí kết hôn', 'Mới dự định cưới'],
        ['<b>2. Được pháp luật quy định</b>', 'Luật Hôn nhân và gia đình có quy định', 'Hai người hẹn hò, luật không gắn hậu quả nào'],
        ['<b>3. Gắn với hậu quả pháp lí:</b> phát sinh, thay đổi, chấm dứt quan hệ', 'Phát sinh quan hệ vợ chồng {402}', 'Hẹn hò chưa làm phát sinh quan hệ vợ chồng']) +
      '<p><b>Do mấy sự kiện tạo thành?</b> {403}</p><ul><li><b>Đơn nhất:</b> chỉ một sự kiện thực tế. Ví dụ hành vi xâm phạm tài sản của người khác.</li><li><b>Phức hợp:</b> nhiều sự kiện, thiếu một là chưa đủ. Ví dụ nghỉ hưu = đủ tuổi + đủ số năm công tác + có quyết định cho nghỉ hưu.</li></ul>' +
      '<p><b>Có phụ thuộc ý chí con người không?</b> {402–403}</p><ul><li><b>Sự biến:</b> xảy ra ngoài ý chí con người. Ví dụ cái chết làm chấm dứt quan hệ vợ chồng.</li><li><b>Hành vi:</b> xử sự của con người, gồm hành động (giao kết hợp đồng) và không hành động (bỏ mặc không cứu người); có thể hợp pháp hoặc bất hợp pháp.</li></ul>'],
    ['Vai trò của sự kiện pháp lí', '<p class="flow"><span>Quy phạm pháp luật<small>đặt ra mẫu chung</small></span><span>Sự kiện pháp lí<small>xảy ra trong thực tế</small></span><span>Quan hệ pháp luật<small>chủ thể, nội dung, khách thể cụ thể</small></span></p>' +
      '<ul><li><b>Cầu nối</b> giữa quy phạm (chung) và quan hệ pháp luật (cụ thể). Có Luật Hôn nhân và gia đình mà không có yêu cầu của hai người và quyết định của cơ quan có thẩm quyền thì chưa có quan hệ vợ chồng. {401}</li><li><b>Căn cứ xác định thời điểm</b> quan hệ, và do đó quyền, nghĩa vụ, phát sinh, thay đổi hay chấm dứt. {402}</li><li><b>Một sự kiện có thể có nhiều hệ quả</b> {402}. Ví dụ một người chết làm chấm dứt quan hệ vợ chồng, đồng thời làm phát sinh quan hệ thừa kế.</li></ul>' +
      '<p><b>Theo dõi quan hệ mua xe của A và B</b> (ví dụ tự đặt):</p>' +
      tb(['Sự kiện pháp lí', 'Tác động', 'Quyền, nghĩa vụ'],
        ['Hai bên kí hợp đồng', '<b>Phát sinh</b>', 'A phải trả tiền, B phải giao xe'],
        ['Hai bên thoả thuận lùi ngày giao xe', '<b>Thay đổi</b>', 'B được giao xe muộn hơn'],
        ['B giao xe, A trả đủ tiền', '<b>Chấm dứt</b>', 'Hai bên đã làm xong nghĩa vụ mua bán']) +
      trap('Không phải sự kiện thực tế nào cũng là sự kiện pháp lí, chỉ những sự kiện được pháp luật quy định. Trời mưa bình thường thì không; bão làm hỏng nhà đã mua bảo hiểm thì có.')],
  ],
  o: ['Mở bài: khái niệm quan hệ pháp luật; nêu ngay 3 thành phần và sự kiện pháp lí là điều kiện làm quan hệ phát sinh, thay đổi, chấm dứt.', 'Thành phần 1, chủ thể: khái niệm, năng lực pháp luật, năng lực hành vi, các loại chủ thể.', 'Thành phần 2, nội dung: quyền chủ thể (3 khả năng), nghĩa vụ (3 sự cần thiết), tính tương ứng.', 'Thành phần 3, khách thể: khái niệm, ví dụ, ý nghĩa.', 'Sự kiện pháp lí: khái niệm, 3 dấu hiệu, phân loại theo ý chí và theo số lượng sự kiện.', 'Vai trò: cầu nối giữa quy phạm và quan hệ cụ thể; căn cứ xác định thời điểm.', 'Kết: lấy ví dụ mua xe, chỉ đủ 3 thành phần rồi chỉ riêng sự kiện pháp lí.'],
  f: [
    ['Sự kiện pháp lí có phải là thành phần của quan hệ pháp luật không?', 'Không. Quan hệ pháp luật chỉ có 3 thành phần: chủ thể, nội dung, khách thể (tr. 389). Sự kiện pháp lí là điều kiện thực tế làm quan hệ phát sinh, thay đổi hoặc chấm dứt (tr. 401–402).'],
    ['Một sự kiện cần có gì để là sự kiện pháp lí?', 'Phải là sự kiện đã xảy ra trong thực tế, được pháp luật quy định, và gắn với việc phát sinh, thay đổi hoặc chấm dứt quan hệ pháp luật. (tách từ định nghĩa, tr. 402)'],
    ['Phân biệt nội dung và khách thể của quan hệ pháp luật?', 'Nội dung là quyền và nghĩa vụ của các bên: được làm gì, phải làm gì. Khách thể là lợi ích khiến các bên tham gia. Mua xe: nội dung là giao xe, trả tiền; khách thể là quyền sở hữu tài sản. (tr. 396, 399)'],
    ['Trẻ sơ sinh có phải chủ thể quan hệ pháp luật không?', 'Có. Trẻ có năng lực pháp luật nên là chủ thể (thụ động), ví dụ thừa kế, thực hiện qua người đại diện hợp pháp. (tr. 391)'],
    ['Doanh nghiệp tư nhân có là pháp nhân không?', 'Không. Sách xếp doanh nghiệp tư nhân vào tổ chức không phải pháp nhân. (tr. 395–396)'],
    ['Sự biến khác hành vi ở đâu?', 'Ở yếu tố ý chí. Sự biến nằm ngoài ý chí con người, hành vi là xử sự của con người. (tr. 402–403)'],
  ],
  c: [
    ['3 thành phần của quan hệ pháp luật?', 'Chủ thể (ai); nội dung (quyền, nghĩa vụ); khách thể (lợi ích).'],
    ['Sự kiện pháp lí có phải thành phần của quan hệ pháp luật không?', 'Không. Nó là điều kiện thực tế làm quan hệ phát sinh, thay đổi, chấm dứt.'],
    ['Năng lực chủ thể gồm gì?', 'Năng lực pháp luật và năng lực hành vi pháp luật.'],
    ['Năng lực pháp luật khác năng lực hành vi?', 'Năng lực pháp luật: khả năng có quyền, nghĩa vụ. Năng lực hành vi: khả năng tự mình thực hiện quyền, nghĩa vụ.'],
    ['4 điều kiện của pháp nhân?', 'Hợp pháp; cơ cấu thống nhất, hoàn chỉnh; tài sản độc lập, tự chịu trách nhiệm; nhân danh mình.'],
    ['Quyền chủ thể gồm 3 khả năng nào?', 'Tự xử sự; yêu cầu bên kia; yêu cầu nhà nước bảo vệ.'],
    ['Nghĩa vụ chủ thể gồm 3 sự cần thiết nào?', 'Phải làm; phải kiềm chế không làm; phải chịu trách nhiệm pháp lí khi làm sai.'],
    ['Khách thể của quan hệ mua bán tài sản?', 'Quyền sở hữu tài sản.'],
    ['Sự kiện pháp lí là gì?', 'Sự kiện thực tế mà khi xảy ra được pháp luật gắn với việc phát sinh, thay đổi, chấm dứt quan hệ pháp luật.'],
    ['3 dấu hiệu của sự kiện pháp lí?', 'Sự kiện thực tế; được pháp luật quy định; làm phát sinh, thay đổi hoặc chấm dứt quan hệ pháp luật.'],
    ['Đơn nhất và phức hợp?', 'Đơn nhất: một sự kiện. Phức hợp: nhiều sự kiện, thiếu một là chưa đủ, ví dụ nghỉ hưu.'],
    ['Sự biến và hành vi?', 'Sự biến: ngoài ý chí con người. Hành vi: xử sự của con người, gồm hành động và không hành động.'],
    ['Vai trò của sự kiện pháp lí?', 'Cầu nối giữa quy phạm và quan hệ cụ thể; căn cứ xác định thời điểm phát sinh, thay đổi, chấm dứt quyền và nghĩa vụ.'],
  ],
  q: [
    ['Các thành phần của quan hệ pháp luật là:', ['Chủ thể, nội dung, khách thể', 'Giả định, quy định, chế tài', 'Chủ thể, khách thể, mặt khách quan', 'Quyền, nghĩa vụ, trách nhiệm'], 'Giả định, quy định, chế tài là cơ cấu quy phạm. Mặt khách quan thuộc cấu thành vi phạm.', '389'],
    ['Bé 3 tuổi được thừa kế nhà của ông. Bé:', ['Là chủ thể, thực hiện quyền qua người đại diện', 'Không là chủ thể vì chưa đủ 6 tuổi', 'Là chủ thể và tự bán được căn nhà', 'Chỉ là chủ thể khi đủ 18 tuổi'], 'Bé có năng lực pháp luật nhưng chưa có năng lực hành vi.', '391'],
    ['Khẳng định nào đúng?', ['Có năng lực hành vi thì phải có năng lực pháp luật', 'Có năng lực pháp luật thì phải có năng lực hành vi', 'Hai năng lực của cá nhân luôn phát sinh cùng lúc', 'Năng lực pháp luật là thuộc tính tự nhiên'], 'Năng lực pháp luật là tiền đề. Hai năng lực phát sinh cùng lúc là ở pháp nhân.', '391–392, 395'],
    ['Chị A kí hợp đồng mua xe của anh B. Việc giao kết hợp đồng là:', ['Sự kiện pháp lí làm phát sinh quan hệ', 'Khách thể của quan hệ', 'Chủ thể của quan hệ', 'Thành phần thứ tư của quan hệ'], 'Quan hệ pháp luật chỉ có 3 thành phần. Sự kiện pháp lí nằm ngoài, làm quan hệ phát sinh, thay đổi hoặc chấm dứt.', '389, 402–403'],
    ['Nội dung của quan hệ pháp luật là:', ['Quyền và nghĩa vụ pháp lí của các chủ thể', 'Lợi ích mà các bên hướng tới', 'Các điều khoản ghi trong văn bản luật', 'Độ tuổi và nhận thức của các bên'], 'Lợi ích hướng tới là khách thể.', '396'],
    ['Người chồng qua đời vì bệnh. Đối với quan hệ vợ chồng, đây là:', ['Sự biến làm chấm dứt quan hệ', 'Hành vi làm chấm dứt quan hệ', 'Sự biến làm phát sinh quan hệ', 'Không phải sự kiện pháp lí'], 'Cái chết nằm ngoài ý chí con người.', '402–403'],
    ['Người lao động được nghỉ hưu khi đủ tuổi, đủ năm công tác và có quyết định. Đây là sự kiện pháp lí:', ['Phức hợp', 'Đơn nhất', 'Sự biến', 'Bất hợp pháp'], 'Thiếu một sự kiện thì chưa có hệ quả pháp lí.', '403'],
    ['Đã có Luật Hôn nhân và gia đình nhưng hai người chưa đăng kí kết hôn. Quan hệ pháp luật vợ chồng:', ['Chưa phát sinh vì thiếu sự kiện pháp lí', 'Đã phát sinh vì đã có luật', 'Phát sinh khi hai người yêu nhau', 'Phát sinh khi hai gia đình đồng ý'], 'Quy phạm chỉ đặt mẫu, sự kiện pháp lí mới làm quan hệ cụ thể phát sinh.', '401–402'],
    ['Thấy người gặp nạn, có điều kiện mà không cứu giúp là:', ['Hành vi dưới dạng không hành động', 'Sự biến vì không làm gì cả', 'Không phải sự kiện pháp lí', 'Hành vi dưới dạng hành động'], 'Hành vi gồm cả hành động và không hành động.', '403'],
    ['Trong quan hệ thuê nhà, khách thể là:', ['Quyền sử dụng tài sản', 'Bên thuê và bên cho thuê', 'Nghĩa vụ trả tiền thuê đúng hạn', 'Việc giao kết hợp đồng thuê'], 'Bên thuê, bên cho thuê là chủ thể; trả tiền là nội dung; giao kết hợp đồng là sự kiện pháp lí.', '400'],
  ],
},
{
  t: 'Thực hiện và áp dụng pháp luật',
  full: 'Các hình thức thực hiện pháp luật, trường hợp nào cần áp dụng pháp luật, mối quan hệ giữa áp dụng pháp luật với các hình thức thực hiện pháp luật còn lại, thế nào là tương tự pháp luật',
  pg: 'tr. 405–417',
  core: '4 hình thức: <b>tuân theo</b> (không làm điều cấm), <b>thi hành</b> (làm điều buộc), <b>sử dụng</b> (làm điều được phép), <b>áp dụng</b> (cơ quan có thẩm quyền ra quyết định cho vụ việc cụ thể).',
  s: [
    ['Trả lời thẳng câu hỏi', tb(['Đề hỏi', 'Trả lời ngắn'],
        ['Các hình thức thực hiện pháp luật', '4 hình thức {406–407}: tuân theo (không làm điều cấm), thi hành (làm điều buộc), sử dụng (làm điều được phép), áp dụng (chủ thể có thẩm quyền giải quyết vụ việc cụ thể)'],
        ['Trường hợp nào cần áp dụng pháp luật', '6 trường hợp {411–412}: quyền, nghĩa vụ không tự phát sinh; có tranh chấp; cần chế tài; cần cưỡng chế khác; cần kiểm tra, giám sát; cần xác nhận sự kiện'],
        ['Quan hệ giữa áp dụng với 3 hình thức còn lại', 'Áp dụng vừa là một hình thức thực hiện, vừa là biện pháp bảo đảm cho pháp luật được thực hiện. Khi áp dụng, chủ thể có thẩm quyền cũng phải tuân theo, thi hành và sử dụng pháp luật {408–409}'],
        ['Thế nào là tương tự pháp luật', 'Giải quyết vụ việc khi <b>không có quy phạm trực tiếp</b> và <b>cũng không có quy phạm gần giống</b>, nên phải dựa vào nguyên tắc chung của pháp luật, lẽ công bằng, ý thức pháp luật {417}'])],
    ['Thực hiện pháp luật là gì?', def('Thực hiện pháp luật là hành vi thực tế, hợp pháp, có mục đích của các chủ thể được hình thành trong quá trình hiện thực hóa các quy định của pháp luật. {405}')],
    ['4 hình thức thực hiện pháp luật', tb(['Hình thức', 'Chủ thể làm gì?', 'Dạng hành vi', 'Ai?', 'Ví dụ'],
        ['Tuân theo (tuân thủ)', 'Kiềm chế, không làm điều pháp luật <b>cấm</b>', 'Không hành động', 'Mọi chủ thể', 'Không trao đổi bài khi kiểm tra {406}'],
        ['Thi hành (chấp hành)', 'Làm điều pháp luật <b>buộc</b> phải làm', 'Hành động', 'Mọi chủ thể', 'Người bơi giỏi cứu người sắp chết đuối {406–407}'],
        ['Sử dụng (vận dụng)', 'Làm điều pháp luật <b>cho phép</b>', 'Làm hoặc không, tuỳ ý muốn', 'Mọi chủ thể', 'Lập di chúc {407}'],
        ['Áp dụng', 'Giải quyết vụ việc cụ thể, xác định quyền, nghĩa vụ, trách nhiệm', 'Ra quyết định', '<b>Chỉ</b> cơ quan, người có thẩm quyền hoặc tổ chức được trao quyền', 'Toà án tuyên án {407, 412}']) +
      tip('<b>Cấm</b> → tuân theo. <b>Buộc</b> → thi hành. <b>Cho phép</b> → sử dụng. <b>Có thẩm quyền ra quyết định</b> → áp dụng.') +
      trap('"Tuân thủ" là <b>không làm</b>, "thi hành" là <b>phải làm</b>. Không vượt đèn đỏ là tuân thủ; đi nộp thuế là thi hành.')],
    ['Áp dụng pháp luật', def('Áp dụng pháp luật là hoạt động do các chủ thể có thẩm quyền tiến hành nhằm cá biệt hoá quy phạm pháp luật thành quyền, nghĩa vụ, trách nhiệm cụ thể, đối với các cá nhân, tổ chức trong các trường hợp cụ thể. {411}') +
      '<p><b>4 đặc điểm</b> {409–410}: mang tính quyền lực nhà nước; theo trình tự, thủ tục luật định; cá biệt hoá quy phạm cho từng trường hợp; có tính sáng tạo.</p>' +
      '<p><b>4 giai đoạn</b> {413–416}:</p>' + steps(
        ['Phân tích, đánh giá tình tiết', 'Thu thập thông tin, làm rõ sự thật khách quan.'],
        ['Lựa chọn quy phạm', 'Quy phạm phải đang có hiệu lực ở thời điểm xảy ra vụ việc, trừ trường hợp pháp luật quy định khác.'],
        ['Ra quyết định', 'Ban hành văn bản áp dụng pháp luật, hợp pháp và khả thi.'],
        ['Tổ chức thực hiện quyết định', 'Chuẩn bị điều kiện, kiểm tra, giám sát.'])],
    ['6 trường hợp cần áp dụng pháp luật', steps(
        ['Quyền, nghĩa vụ không mặc nhiên phát sinh, thay đổi, chấm dứt', 'Cần nhà nước can thiệp. VD: công nhận quan hệ vợ chồng, khen thưởng. {411}'],
        ['Có tranh chấp mà các bên không tự giải quyết được', 'VD: tranh chấp thừa kế, đất đai. {411}'],
        ['Cần áp dụng chế tài với người vi phạm', 'VD: toà phạt tù, cảnh sát giao thông phạt tiền. {411–412}'],
        ['Cần cưỡng chế dù không có vi phạm', 'VD: cách li người mắc bệnh truyền nhiễm, trưng thu tài sản, giải phóng mặt bằng. {412}'],
        ['Cần kiểm tra, giám sát việc thực hiện quyền, nghĩa vụ', 'Trong một số quan hệ nhất định. {412}'],
        ['Cần xác nhận một sự kiện thực tế', 'VD: công nhận một người đã chết hoặc mất tích. {412}']) +
      tip('<b>Phát sinh – Tranh chấp – Chế tài – Cưỡng chế – Kiểm tra – Xác nhận.</b>')],
    ['Quan hệ giữa áp dụng và 3 hình thức còn lại', mine('Ý chính lấy từ tr. 408–409, mình sắp xếp lại thành ba mặt.') +
      '<ul><li><b>Giống nhau:</b> đều là hành vi thực tế, hợp pháp, nhằm đưa pháp luật vào đời sống.</li><li><b>Áp dụng bảo đảm cho ba hình thức kia.</b> Khi cá nhân, tổ chức không thực hiện hoặc thực hiện không đúng, cơ quan có thẩm quyền can thiệp. Vì thế áp dụng <b>vừa là một hình thức thực hiện, vừa là biện pháp bảo đảm</b> pháp luật được thực hiện. {409}</li><li><b>Ba hình thức kia có trong hoạt động áp dụng.</b> Người áp dụng cũng phải không làm điều cấm (tuân theo), làm đúng nhiệm vụ (thi hành) và dùng đúng quyền hạn (sử dụng). {408–409}</li><li><b>Ba hình thức kia có thể dẫn đến áp dụng.</b> VD: anh C nộp đơn kiện (sử dụng) → toà thụ lí, ra bản án (áp dụng) → người thua kiện trả tiền (thi hành).</li></ul>' +
      tb(['', 'Tuân theo, thi hành, sử dụng', 'Áp dụng'],
        ['Chủ thể', 'Mọi cá nhân, tổ chức', 'Chủ thể có thẩm quyền'],
        ['Tính quyền lực', 'Không', 'Có, thể hiện ý chí đơn phương {409}'],
        ['Thủ tục', 'Thường không chặt chẽ', 'Chặt chẽ do luật định'],
        ['Kết quả', 'Hành vi xử sự', 'Quyết định, văn bản áp dụng pháp luật {414–415}'])],
    ['Áp dụng pháp luật tương tự', def('Áp dụng pháp luật tương tự là hoạt động giải quyết các vụ việc cụ thể của các chủ thể có thẩm quyền khi không có các quy phạm pháp luật trực tiếp điều chỉnh vụ việc đó. {416}') +
      '<p><b>Vì sao cần?</b> Đời sống đa dạng, người làm luật không dự liệu hết, nên có "lỗ hổng". {416}</p>' +
      tb(['', 'Tương tự quy phạm pháp luật', 'Tương tự pháp luật'],
        ['Khi nào?', 'Không có quy phạm trực tiếp, nhưng <b>có</b> quy phạm cho trường hợp gần giống', 'Không có quy phạm trực tiếp và <b>cũng không có</b> quy phạm gần giống'],
        ['Dựa vào', 'Quy phạm của trường hợp gần giống', 'Nguyên tắc chung của pháp luật, lẽ công bằng, ý thức pháp luật'],
        ['Ví dụ giả định', 'Luật có quy định về gửi giữ xe máy nhưng chưa có về xe điện cá nhân. Toà dùng quy định gửi giữ xe máy', 'Một loại tài sản hoàn toàn mới phát sinh tranh chấp, không có quy định nào gần giống. Toà dựa vào nguyên tắc thiện chí, lẽ công bằng'],
        ['Trang', '{416}', '{417}']) +
      '<p><b>3 điều kiện</b> {417}:</p><ol><li>Nhằm bảo vệ lợi ích chính đáng và trật tự xã hội.</li><li>Chắc chắn không có quy phạm trực tiếp điều chỉnh.</li><li>Có quy phạm cho trường hợp gần giống, hoặc xác định được nguyên tắc, lẽ phải, lẽ công bằng để dựa vào.</li></ol>' +
      '<p>Đây là giải pháp <b>tạm thời</b>. Giải quyết xong cần kiến nghị ban hành quy phạm để lấp lỗ hổng. {417}</p>' +
      trap('Thứ tự: tìm quy phạm trực tiếp → tương tự quy phạm → tương tự pháp luật. Bổ sung ngoài sách: không được áp dụng tương tự để kết tội, vì chỉ hành vi được Bộ luật Hình sự quy định mới là tội phạm.')],
  ],
  o: ['Mở bài: khái niệm thực hiện pháp luật.', '4 hình thức: chủ thể, dạng hành vi, loại quy phạm, ví dụ.', 'Áp dụng pháp luật: khái niệm, 4 đặc điểm, nhắc 4 giai đoạn.', '6 trường hợp cần áp dụng, mỗi trường hợp một ví dụ.', 'Mối quan hệ: giống và khác; vừa là hình thức thực hiện vừa là biện pháp bảo đảm; ba hình thức kia có trong áp dụng.', 'Áp dụng tương tự: lí do, hai loại, ba điều kiện, tính tạm thời.', 'Kết: liên hệ thực tế, vai trò của người áp dụng pháp luật.'],
  f: [
    ['Công dân bình thường có áp dụng pháp luật được không?', 'Không, trừ khi là chủ thể được nhà nước trao quyền. Công dân tuân theo, thi hành và sử dụng pháp luật. (tr. 407, 409)'],
    ['Đăng kí kết hôn là hình thức nào?', 'Hai mặt: đôi nam nữ đi đăng kí là sử dụng quyền kết hôn; cơ quan đăng kí và công nhận là áp dụng pháp luật. (tr. 407, 411)'],
    ['Văn bản quy phạm và văn bản áp dụng khác nhau thế nào?', 'Văn bản quy phạm chứa quy tắc chung, dùng nhiều lần. Văn bản áp dụng chứa quyết định cá biệt cho chủ thể cụ thể, dùng một lần, ví dụ bản án. (tr. 301, 415)'],
  ],
  c: [
    ['4 hình thức thực hiện pháp luật?', 'Tuân theo; thi hành; sử dụng; áp dụng pháp luật.'],
    ['Tuân theo khác thi hành thế nào?', 'Tuân theo: không làm điều cấm (không hành động). Thi hành: làm điều bắt buộc (hành động).'],
    ['Hình thức nào chỉ chủ thể có thẩm quyền mới thực hiện?', 'Áp dụng pháp luật.'],
    ['4 đặc điểm của áp dụng pháp luật?', 'Tính quyền lực nhà nước; theo trình tự, thủ tục luật định; cá biệt hoá quy phạm; tính sáng tạo.'],
    ['4 giai đoạn áp dụng pháp luật?', 'Đánh giá tình tiết; lựa chọn quy phạm; ra quyết định; tổ chức thực hiện quyết định.'],
    ['6 trường hợp cần áp dụng pháp luật?', 'Quyền, nghĩa vụ không mặc nhiên phát sinh; tranh chấp; chế tài với vi phạm; cưỡng chế khác; kiểm tra, giám sát; xác nhận sự kiện.'],
    ['Vì sao nói áp dụng có vị trí đặc biệt?', 'Vừa là hình thức thực hiện pháp luật, vừa là biện pháp bảo đảm cho pháp luật được thực hiện.'],
    ['Tương tự quy phạm khác tương tự pháp luật?', 'Tương tự quy phạm: có quy phạm gần giống để dựa vào. Tương tự pháp luật: không có, phải dựa vào nguyên tắc chung, lẽ công bằng.'],
    ['3 điều kiện áp dụng tương tự?', 'Vì lợi ích chính đáng; chắc chắn không có quy phạm trực tiếp; có quy phạm gần giống hoặc nguyên tắc, lẽ công bằng để dựa vào.'],
  ],
  q: [
    ['Anh A không buôn bán ma tuý dù bị rủ rê. Đây là:', ['Tuân theo pháp luật', 'Thi hành pháp luật', 'Sử dụng pháp luật', 'Áp dụng pháp luật'], 'Kiềm chế không làm điều cấm.', '406'],
    ['Chị B kê khai và nộp thuế thu nhập đúng hạn. Đây là:', ['Thi hành pháp luật', 'Tuân theo pháp luật', 'Sử dụng pháp luật', 'Áp dụng pháp luật'], 'Làm điều pháp luật buộc phải làm, dưới dạng hành động.', '406–407'],
    ['Ông C lập di chúc để lại nhà cho con. Đây là:', ['Sử dụng pháp luật', 'Thi hành pháp luật', 'Tuân theo pháp luật', 'Áp dụng pháp luật'], 'Thực hiện điều pháp luật cho phép.', '407'],
    ['Cảnh sát giao thông ra quyết định phạt người vượt đèn đỏ. Đây là:', ['Áp dụng pháp luật', 'Thi hành pháp luật', 'Sử dụng pháp luật', 'Tuân theo pháp luật'], 'Người có thẩm quyền ra quyết định cá biệt.', '407, 412'],
    ['Cưỡng chế cách li người mắc bệnh truyền nhiễm là trường hợp áp dụng pháp luật khi:', ['Cần cưỡng chế dù không có vi phạm', 'Cần áp dụng chế tài với vi phạm', 'Có tranh chấp giữa các bên', 'Cần xác nhận một sự kiện thực tế'], 'Người bệnh không vi phạm, nhưng cần can thiệp vì lợi ích chung.', '412'],
    ['Toà án tuyên bố một người mất tích là trường hợp:', ['Xác nhận một sự kiện thực tế', 'Áp dụng chế tài', 'Giải quyết tranh chấp', 'Kiểm tra, giám sát'], 'Có xác nhận thì nó mới thành sự kiện pháp lí.', '412'],
    ['Quan hệ giữa áp dụng pháp luật với các hình thức khác:', ['Vừa là một hình thức thực hiện, vừa bảo đảm thực hiện', 'Tách biệt hoàn toàn với ba hình thức kia', 'Thay thế cho ba hình thức kia', 'Chỉ xảy ra khi có vi phạm pháp luật'], 'Áp dụng còn diễn ra cả khi không có vi phạm.', '409, 411–412'],
    ['Vụ việc không có quy phạm trực tiếp, nhưng có quy phạm điều chỉnh trường hợp gần giống. Phải dùng:', ['Áp dụng tương tự quy phạm pháp luật', 'Áp dụng tương tự pháp luật', 'Từ chối giải quyết', 'Giải thích không chính thức'], 'Chỉ khi cũng không có quy phạm gần giống mới dùng tương tự pháp luật.', '416–417'],
    ['Áp dụng tương tự pháp luật dựa vào:', ['Nguyên tắc chung của pháp luật, lẽ công bằng', 'Quy phạm của trường hợp gần giống', 'Ý muốn riêng của các bên', 'Pháp luật của nước láng giềng'], 'Dựa vào quy phạm gần giống là tương tự quy phạm.', '417'],
    ['Thứ tự đúng của các giai đoạn áp dụng pháp luật:', ['Đánh giá tình tiết, chọn quy phạm, ra quyết định, tổ chức thực hiện', 'Chọn quy phạm, đánh giá tình tiết, ra quyết định, tổ chức thực hiện', 'Ra quyết định, đánh giá tình tiết, chọn quy phạm, tổ chức thực hiện', 'Đánh giá tình tiết, ra quyết định, chọn quy phạm, tổ chức thực hiện'], 'Phải hiểu đúng vụ việc rồi mới chọn được quy phạm.', '413–416'],
  ],
},
{
  t: 'Vi phạm pháp luật và trách nhiệm pháp lí',
  full: 'Các yếu tố cấu thành vi phạm pháp luật, mối quan hệ giữa vi phạm pháp luật và trách nhiệm pháp lí',
  pg: 'tr. 423–443',
  core: '4 yếu tố cấu thành: <b>mặt khách quan, mặt chủ quan, chủ thể, khách thể</b>. Vi phạm pháp luật là cơ sở, trách nhiệm pháp lí là hậu quả bất lợi mà người vi phạm phải gánh.',
  s: [
    ['Trả lời thẳng câu hỏi', tb(['Đề hỏi', 'Trả lời ngắn'],
        ['Các yếu tố cấu thành vi phạm pháp luật', '4 yếu tố {426}: <b>mặt khách quan</b> (biểu hiện bên ngoài), <b>mặt chủ quan</b> (diễn biến tâm lí: lỗi, động cơ, mục đích), <b>chủ thể</b> (người, tổ chức có năng lực trách nhiệm pháp lí), <b>khách thể</b> (quan hệ xã hội bị xâm hại)'],
        ['Quan hệ giữa vi phạm pháp luật và trách nhiệm pháp lí', 'Vi phạm là <b>cơ sở</b>, trách nhiệm là <b>hậu quả bất lợi</b>: có vi phạm mới có trách nhiệm {433}. Cấu thành vi phạm là căn cứ truy cứu {439–442}. Trách nhiệm tác động lại: trừng phạt, giáo dục, phòng ngừa vi phạm {436–437}'])],
    ['Vi phạm pháp luật là gì?', def('Vi phạm pháp luật là hành vi trái pháp luật, có lỗi, do chủ thể có năng lực trách nhiệm pháp lí thực hiện, xâm hại các quan hệ xã hội được pháp luật bảo vệ. {426}') +
      '<p><b>4 dấu hiệu, thiếu một là không phải vi phạm</b> {423–426}:</p>' + steps(
        ['Hành vi thực tế', 'Không phải suy nghĩ, ước mơ.'],
        ['Trái pháp luật', 'Trái đạo đức mà không trái luật thì không phải.'],
        ['Chủ thể có năng lực trách nhiệm pháp lí', 'Đủ tuổi, nhận thức và điều khiển được hành vi.'],
        ['Có lỗi', 'Có lựa chọn khác mà vẫn chọn làm trái.']) +
      trap('Mọi vi phạm pháp luật đều là hành vi trái pháp luật, nhưng <b>không phải mọi hành vi trái pháp luật đều là vi phạm pháp luật</b>. {426}')],
    ['4 yếu tố cấu thành', tb(['Yếu tố', 'Gồm những gì', 'Hỏi nhanh'],
        ['Mặt khách quan', 'Hành vi trái pháp luật, hậu quả, thời gian, địa điểm, công cụ, thủ đoạn; quan hệ nhân quả {427, 440}', 'Bên ngoài đã xảy ra chuyện gì?'],
        ['Mặt chủ quan', 'Lỗi, động cơ, mục đích {428–429}', 'Bên trong nghĩ gì?'],
        ['Chủ thể', 'Cá nhân, tổ chức có năng lực trách nhiệm pháp lí {429–430}', 'Ai làm?'],
        ['Khách thể', 'Quan hệ xã hội được pháp luật bảo vệ bị xâm hại {430}', 'Xâm hại điều gì?']) +
      tip('<b>Ai</b> (chủ thể) – <b>làm gì</b> (khách quan) – <b>nghĩ gì</b> (chủ quan) – <b>hại điều gì</b> (khách thể).') +
      trap('Khách thể khác <b>đối tượng tác động</b>. Trộm xe máy: khách thể là quyền sở hữu, đối tượng tác động là chiếc xe. {430}')],
    ['Làm rõ từng yếu tố', def('Cấu thành vi phạm pháp luật là toàn bộ những yếu tố, những bộ phận hợp thành một vi phạm pháp luật cụ thể, bao gồm mặt khách quan, chủ thể, mặt chủ quan và khách thể. {426}') + steps(
        ['Mặt khách quan', 'Toàn bộ những biểu hiện ra bên ngoài của vi phạm {427}. <b>Hành vi trái pháp luật:</b> hành động (trộm cắp) hoặc không hành động (trốn nghĩa vụ quân sự). <b>Hậu quả:</b> thiệt hại đã xảy ra hoặc bị đe doạ xảy ra. <b>Quan hệ nhân quả:</b> hành vi có trước và trực tiếp gây ra thiệt hại {440}. Còn có thời gian, địa điểm, công cụ, thủ đoạn.'],
        ['Mặt chủ quan', 'Toàn bộ diễn biến tâm lí của chủ thể khi vi phạm {428}. <b>Lỗi:</b> thái độ với hành vi và hậu quả. <b>Động cơ:</b> động lực bên trong thúc đẩy, như ghen tuông, vụ lợi. <b>Mục đích:</b> kết quả muốn đạt được. {428–429}'],
        ['Chủ thể', 'Cá nhân, tổ chức có năng lực trách nhiệm pháp lí đã thực hiện vi phạm. Với <b>cá nhân</b>, xét độ tuổi và khả năng nhận thức, điều khiển hành vi. Với <b>tổ chức</b>, xét địa vị pháp lí. {429–430}'],
        ['Khách thể', 'Quan hệ xã hội được pháp luật bảo vệ nhưng bị vi phạm xâm hại. Một vi phạm có thể xâm hại nhiều khách thể: cướp tài sản xâm hại cả sức khoẻ, tính mạng lẫn quyền sở hữu. {430}'])],
    ['4 loại lỗi', tb(['Loại lỗi', 'Thấy trước hậu quả?', 'Thái độ với hậu quả', 'Ví dụ (tự đặt)'],
        ['Cố ý trực tiếp', 'Có', '<b>Mong muốn</b> xảy ra', 'Đâm người để giết'],
        ['Cố ý gián tiếp', 'Có', 'Không mong nhưng <b>để mặc</b>', 'Giăng điện chống trộm, biết có thể chết người mà kệ'],
        ['Vô ý do quá tự tin', 'Có', '<b>Tin</b> là không xảy ra hoặc ngăn được', 'Phóng nhanh vì tin tay lái mình giỏi'],
        ['Vô ý do cẩu thả', '<b>Không</b>, dù phải và có thể thấy trước', 'Không nghĩ tới', 'Y tá phát nhầm thuốc vì không đọc nhãn']) +
      '<p>Căn cứ: {428}. <b>Động cơ</b> chỉ có ở lỗi cố ý. <b>Mục đích</b> chỉ có ở lỗi cố ý trực tiếp. {429}</p>'],
    ['Phân tích mẫu một vụ việc', '<p>K (22 tuổi, bình thường) thiếu tiền trả nợ, lẻn vào nhà hàng xóm lúc 2 giờ sáng lấy trộm xe máy trị giá 30 triệu đồng.</p>' +
      tb(['Yếu tố', 'Phân tích'],
        ['Mặt khách quan', 'Hành vi lén lút lấy xe; hậu quả mất tài sản 30 triệu; 2 giờ sáng, tại nhà hàng xóm'],
        ['Mặt chủ quan', 'Lỗi cố ý trực tiếp; động cơ: cần tiền trả nợ; mục đích: chiếm đoạt xe'],
        ['Chủ thể', 'K, đủ tuổi, có khả năng nhận thức và điều khiển hành vi'],
        ['Khách thể', 'Quyền sở hữu tài sản của hàng xóm']) + '<p>Kết luận: đủ 4 yếu tố, là vi phạm hình sự (tội phạm).</p>'],
    ['4 loại vi phạm và 4 loại trách nhiệm', tb(['Vi phạm', 'Trách nhiệm tương ứng', 'Chế tài ví dụ'],
        ['Hình sự (tội phạm) {431}', 'Hình sự: nghiêm khắc nhất, do toà án áp dụng {435}', 'Cảnh cáo, phạt tiền, tù, tử hình'],
        ['Hành chính {431}', 'Hành chính {435}', 'Cảnh cáo, phạt tiền, tước giấy phép'],
        ['Kỉ luật nhà nước {432}', 'Kỉ luật nhà nước {435}', 'Cảnh cáo, hạ bậc lương, buộc thôi việc, buộc thôi học'],
        ['Dân sự {432}', 'Dân sự {435}', 'Bồi thường, xin lỗi, cải chính, buộc thực hiện nghĩa vụ'])],
    ['Trách nhiệm pháp lí là gì?', def('Trách nhiệm pháp lí là sự bắt buộc phải gánh chịu hậu quả pháp lí bất lợi do vi phạm pháp luật. {433}') +
      '<p>Sách nêu 4 nghĩa của từ này và chọn nghĩa trên. {432–433}</p><p><b>5 đặc điểm</b> {433–434}: gắn liền với vi phạm pháp luật; thể hiện thái độ phản ứng của nhà nước, xã hội; luôn bất lợi cho chủ thể; là loại nghĩa vụ pháp lí đặc biệt; được nhà nước bảo đảm thực hiện.</p>'],
    ['Mối quan hệ giữa vi phạm và trách nhiệm', mine('Sách nói rải rác ở nhiều trang, phần dưới gom lại thành các ý để trả lời.') +
      '<p class="flow"><span>Vi phạm pháp luật<small>nguyên nhân, căn cứ thực tế</small></span><span>Truy cứu<small>cơ quan có thẩm quyền, đúng thủ tục</small></span><span>Trách nhiệm pháp lí<small>hậu quả bất lợi</small></span></p>' +
      '<ul><li><b>Vi phạm là cơ sở của trách nhiệm.</b> Không có vi phạm thì không có trách nhiệm pháp lí. Tình thế cấp thiết, phòng vệ chính đáng không làm phát sinh trách nhiệm. {433}</li><li><b>Cấu thành vi phạm là căn cứ để truy cứu:</b> hành vi, hậu quả, lỗi, chủ thể, khách thể quyết định loại và mức trách nhiệm. {439–442}</li><li><b>Loại vi phạm quyết định loại trách nhiệm.</b> {434}</li><li><b>Một vi phạm có thể kéo theo nhiều trách nhiệm</b>, vì xâm hại nhiều khách thể. Nhưng đã chịu trách nhiệm hình sự thì không chịu thêm hành chính và ngược lại, vì cả hai đều là trách nhiệm trước nhà nước. {434–435}</li><li><b>Trách nhiệm tác động lại vi phạm:</b> trừng phạt, giáo dục, răn đe, phòng ngừa, khôi phục quan hệ bị xâm hại. {436–437}</li></ul>' +
      '<h4>Hai lưu ý nên nêu thêm</h4><ul><li><b>Có vi phạm chưa chắc bị truy cứu trên thực tế:</b> hết thời hiệu, được miễn trừ, hoặc thiệt hại không đáng kể. {439–441}</li><li><b>Có thể có trách nhiệm bồi thường dù không có lỗi</b>, như thiệt hại do nguồn nguy hiểm cao độ (khoản 3 Điều 601 Bộ luật Dân sự 2015). Đây là cách hiểu trách nhiệm pháp lí rộng hơn định nghĩa trên. {441}</li></ul>'],
  ],
  o: ['Mở bài: định nghĩa vi phạm pháp luật, nhắc 4 dấu hiệu.', 'Mặt khách quan: hành vi, hậu quả, nhân quả, các yếu tố khác.', 'Mặt chủ quan: 4 loại lỗi, động cơ, mục đích.', 'Chủ thể và khách thể (phân biệt với đối tượng tác động).', 'Phân tích một vụ việc cụ thể theo 4 yếu tố.', 'Khái niệm, đặc điểm, các loại trách nhiệm pháp lí.', 'Mối quan hệ: cơ sở – hậu quả, căn cứ truy cứu, tương ứng về loại, tác động trở lại, ngoại lệ.', 'Kết: ý nghĩa với việc xử lí đúng người, đúng vi phạm, đúng pháp luật.'],
  f: [
    ['Người tâm thần đánh người bị thương có vi phạm pháp luật không?', 'Nếu lúc đó mất khả năng nhận thức hoặc điều khiển hành vi thì không, vì không có năng lực trách nhiệm pháp lí. Hành vi vẫn trái pháp luật. (tr. 425) Việc bồi thường có thể đặt ra với người giám hộ theo luật dân sự (ngoài sách).'],
    ['Vì sao hậu quả không xảy ra vẫn có thể là vi phạm?', 'Vì vi phạm có thể gây ra hoặc chỉ đe doạ gây ra hậu quả, ví dụ vượt đèn đỏ mà chưa gây tai nạn. (tr. 427)'],
    ['Cố ý gián tiếp khác vô ý do quá tự tin thế nào?', 'Cả hai đều thấy trước hậu quả. Cố ý gián tiếp để mặc cho hậu quả xảy ra, còn quá tự tin thì tin rằng nó không xảy ra hoặc ngăn được. (tr. 428)'],
  ],
  c: [
    ['Vi phạm pháp luật là gì?', 'Hành vi trái pháp luật, có lỗi, do chủ thể có năng lực trách nhiệm pháp lí thực hiện, xâm hại quan hệ xã hội được pháp luật bảo vệ.'],
    ['4 yếu tố cấu thành vi phạm pháp luật?', 'Mặt khách quan; mặt chủ quan; chủ thể; khách thể.'],
    ['Mặt chủ quan gồm gì?', 'Lỗi, động cơ, mục đích.'],
    ['4 loại lỗi?', 'Cố ý trực tiếp; cố ý gián tiếp; vô ý do quá tự tin; vô ý do cẩu thả.'],
    ['Khách thể khác đối tượng tác động?', 'Khách thể: quan hệ xã hội được bảo vệ (quyền sở hữu). Đối tượng tác động: bộ phận của khách thể (chiếc xe, con người).'],
    ['4 loại vi phạm pháp luật?', 'Hình sự; hành chính; kỉ luật nhà nước; dân sự.'],
    ['Trách nhiệm pháp lí là gì?', 'Sự bắt buộc phải gánh chịu hậu quả pháp lí bất lợi do vi phạm pháp luật.'],
    ['Hai căn cứ truy cứu trách nhiệm pháp lí?', 'Căn cứ pháp lí (quy định pháp luật) và căn cứ thực tế (vi phạm đã xảy ra).'],
    ['Có thể vừa chịu trách nhiệm hình sự vừa hành chính cho một hành vi?', 'Không, vì đều là trách nhiệm trước nhà nước. Nhưng có thể kèm trách nhiệm dân sự hoặc kỉ luật.'],
  ],
  q: [
    ['Các yếu tố cấu thành vi phạm pháp luật là:', ['Mặt khách quan, mặt chủ quan, chủ thể, khách thể', 'Hành vi, trái pháp luật, có lỗi, có năng lực', 'Chủ thể, nội dung, khách thể, sự kiện', 'Lỗi, động cơ, mục đích, hậu quả'], 'Phương án "hành vi, trái pháp luật..." là dấu hiệu, không phải yếu tố cấu thành.', '426'],
    ['Một người nghĩ đến việc trộm tiền nhưng không làm gì. Người đó:', ['Không vi phạm vì không có hành vi thực tế', 'Vi phạm vì đã có mục đích', 'Vi phạm vì có lỗi cố ý', 'Không vi phạm vì chưa đủ tuổi'], 'Suy nghĩ không phải là vi phạm pháp luật.', '424'],
    ['Khẳng định nào đúng?', ['Mọi vi phạm pháp luật đều là hành vi trái pháp luật', 'Mọi hành vi trái pháp luật đều là vi phạm pháp luật', 'Mọi hành vi trái đạo đức đều vi phạm pháp luật', 'Mọi hành vi gây thiệt hại đều vi phạm pháp luật'], 'Trái pháp luật còn phải có lỗi và do chủ thể có năng lực thực hiện.', '424, 426'],
    ['Lái xe thấy trước có thể gây tai nạn nhưng tin mình tránh được, rồi gây tai nạn. Lỗi là:', ['Vô ý do quá tự tin', 'Vô ý do cẩu thả', 'Cố ý gián tiếp', 'Cố ý trực tiếp'], 'Thấy trước hậu quả nhưng tin là không xảy ra.', '428'],
    ['Người vi phạm thấy trước hậu quả, không mong muốn nhưng để mặc nó xảy ra. Lỗi là:', ['Cố ý gián tiếp', 'Cố ý trực tiếp', 'Vô ý do quá tự tin', 'Vô ý do cẩu thả'], '"Để mặc" là từ khoá của cố ý gián tiếp.', '428'],
    ['H trộm chiếc điện thoại của M. Khách thể của vi phạm là:', ['Quyền sở hữu tài sản của M', 'Chiếc điện thoại của M', 'Bản thân M', 'Hành vi lấy trộm của H'], 'Chiếc điện thoại là đối tượng tác động.', '430'],
    ['Mục đích vi phạm chỉ có ở loại lỗi:', ['Cố ý trực tiếp', 'Cố ý gián tiếp', 'Vô ý do quá tự tin', 'Vô ý do cẩu thả'], 'Chỉ khi mong muốn hậu quả thì mới có mục đích.', '429'],
    ['Quan hệ cơ bản giữa vi phạm pháp luật và trách nhiệm pháp lí là:', ['Vi phạm là cơ sở, trách nhiệm là hậu quả bất lợi', 'Trách nhiệm có trước, vi phạm có sau', 'Hai khái niệm đồng nhất với nhau', 'Có trách nhiệm thì không còn vi phạm'], 'Trách nhiệm pháp lí luôn gắn với vi phạm pháp luật.', '433'],
    ['T phạm tội cố ý gây thương tích. T có thể chịu đồng thời:', ['Trách nhiệm hình sự và dân sự', 'Trách nhiệm hình sự và hành chính', 'Chỉ trách nhiệm hành chính', 'Chỉ trách nhiệm kỉ luật'], 'Hình sự kèm bồi thường dân sự thì được. Hình sự và hành chính thì không đồng thời.', '434–436'],
    ['Phá cửa nhà hàng xóm để dập lửa cứu cả dãy nhà (tình thế cấp thiết). Người đó:', ['Không phát sinh trách nhiệm pháp lí do vi phạm', 'Chịu trách nhiệm hình sự', 'Chịu trách nhiệm hành chính', 'Chịu trách nhiệm kỉ luật'], 'Tình thế cấp thiết không bị coi là vi phạm.', '433'],
  ],
},
];
if (typeof module !== 'undefined') module.exports = { TOPICS };
