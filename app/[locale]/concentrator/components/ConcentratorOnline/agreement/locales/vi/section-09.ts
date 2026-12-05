import type { AgreementSection } from "../../types";

export const section09 = [
  {
    id: "9.1.1",
    title: "Các nguyên tắc chung về sử dụng được phép",
    paragraphs: [
      "Người dùng có nghĩa vụ sử dụng \"Thiết bị\" phù hợp với mục đích sử dụng và các điều kiện của Thỏa thuận.",
      "Tính được phép của việc sử dụng được đánh giá dựa trên những chức năng mà Người dùng có thể tiếp cận và các quy tắc đã thiết lập, chứ không dựa trên việc có đạt được kết quả đã hứa hẹn hay không. Bản thân việc không đạt được kết quả không chứng minh rằng đã có hành vi vi phạm.",
    ],
  },
  {
    id: "9.1.2",
    title: "Sử dụng ngoài mục đích đã quy định",
    paragraphs: [
      "Việc sử dụng \"Thiết bị\" cho những mục đích không liên quan đến sự tập trung chỉ được phép trong phạm vi các khả năng đã quy định.",
      "Việc mở giao diện mà không có ý định tập trung không tự động đồng nghĩa với việc gây thiệt hại cho Công ty. Đồng thời, Công ty có quyền xem xét mục đích sử dụng khi đánh giá việc thực hiện nghĩa vụ.",
    ],
  },
  {
    id: "9.1.3",
    title: "Không được phép gây thiệt hại về mặt kỹ thuật",
    paragraphs: [
      "Nghiêm cấm những hành động nhằm làm gián đoạn khả năng hoạt động của giao diện hoặc các cơ chế liên quan.",
      "Thiệt hại kỹ thuật được hiểu là những sự cố đã được xác nhận ảnh hưởng đến khả năng truy cập hoặc tính toàn vẹn của các thành phần phần mềm. Sự bất tiện phát sinh từ việc Người dùng suy nghĩ về cách giao diện hoạt động không được công nhận là thiệt hại kỹ thuật.",
    ],
  },
  {
    id: "9.1.4",
    title: "Hạn chế đối với việc tạo ra kết quả giả tạo",
    paragraphs: [
      "Người dùng không được cố ý tạo ra thông tin sai lệch về hiệu quả của \"Thiết bị\".",
      "Lệnh cấm áp dụng đối với những tuyên bố mà Người dùng biết rõ là không đúng sự thật về các phép đo được cho là đã ghi nhận. Cảm nhận cá nhân về tính hữu ích hoặc vô ích của một Phiên không trở thành sai sự thật chỉ vì Công ty không đồng ý với cảm nhận đó.",
    ],
  },
  {
    id: "9.1.5",
    title: "Cấm sử dụng với ý định không được phép",
    paragraphs: [
      "Việc sử dụng \"Thiết bị\" nhằm mục đích mà Người dùng biết rõ là trái với công dụng đã quy định có thể được xem là hành vi vi phạm bất kể kết quả thực tế.",
      "Ý định có thể được đánh giá dựa trên những tuyên bố tự nguyện được bày tỏ và các tình tiết có thể quan sát. Công ty không khẳng định rằng \"Thiết bị\" có khả năng trực tiếp xác định những ý định ẩn giấu của Người dùng.",
    ],
  },
  {
    id: "9.2.1",
    title: "Khái niệm can thiệp trái phép",
    paragraphs: [
      "Can thiệp được hiểu là hành vi cố ý thay đổi trình tự hoạt động đã được quy định của \"Thiết bị\".",
      "Việc thay đổi giao diện hiển thị của trang bằng các công cụ trình duyệt không phải lúc nào cũng ảnh hưởng đến hoạt động của dịch vụ. Để công nhận hành vi can thiệp, cần xác lập đối tượng, phương thức và mục đích được giả định của hành động.",
    ],
  },
  {
    id: "9.2.2",
    title: "Hạn chế đối với việc sửa đổi giao diện",
    paragraphs: [
      "Người dùng bị cấm thay đổi các thành phần phần mềm của \"Thiết bị\" nhằm phá vỡ logic vận hành đã được thiết lập.",
      "Người dùng có quyền sử dụng các công cụ hỗ trợ khả năng tiếp cận do trình duyệt cung cấp nếu chúng không làm gián đoạn hoạt động của dịch vụ. Việc hiển thị khác với hình ảnh mẫu tự nó không chứng minh rằng mã phần mềm đã bị sửa đổi.",
    ],
  },
  {
    id: "9.2.3",
    title: "Cấm can thiệp vào các cơ chế tập trung",
    paragraphs: [
      "Không được phép thực hiện những hành động nhằm làm gián đoạn các cơ chế tác động nhận thức được giả định.",
      "Lệnh cấm này áp dụng đối với những nỗ lực được thể hiện một cách khách quan qua hành động, chứ không áp dụng đối với những suy nghĩ tự do về một cơ chế giả định. Việc không có bằng chứng về sự tồn tại của cơ chế không thể được thay thế bằng tuyên bố rằng cơ chế đó đã bị hư hại.",
    ],
  },
  {
    id: "9.2.4",
    title: "Can thiệp nhưng không tạo ra tác động thực tế",
    paragraphs: [
      "Nỗ lực thay đổi hoạt động của \"Thiết bị\" có thể được xem xét riêng biệt với việc đạt được kết quả kỹ thuật tương ứng.",
      "Một nỗ lực không thành công có thể được đánh giá là hành vi độc lập khi có đủ bằng chứng xác nhận. Một nỗ lực chưa được xác lập không được coi là đã được chứng minh chỉ vì không có kết quả kỹ thuật của nỗ lực đó.",
    ],
  },
  {
    id: "9.2.5",
    title: "Hệ quả của việc không thể xác lập hành vi can thiệp",
    paragraphs: [
      "Việc không có dấu hiệu can thiệp không phải là căn cứ để coi hành vi can thiệp đã xảy ra, nhưng cho phép tiến hành kiểm tra bổ sung khi có những tình tiết khác.",
      "Việc kiểm tra bổ sung phải có đối tượng xác định và giới hạn hợp lý. Không được thay thế kết quả \"không phát hiện dấu hiệu\" bằng cách diễn đạt \"hành vi can thiệp đã được che giấu kỹ lưỡng\" khi không có căn cứ mới.",
    ],
  },
  {
    id: "9.3.1",
    title: "Các yêu cầu chung đối với phương pháp tập trung",
    paragraphs: [
      "Người dùng có quyền tự lựa chọn phương pháp tập trung với điều kiện tuân thủ các hạn chế đã thiết lập.",
      "Công ty không quy định tư thế bắt buộc, hướng nhìn hoặc tính chất của độc thoại nội tâm, trừ khi giao diện có quy định rõ ràng khác. Một phương pháp tập trung không được nêu tên không bị coi là bị cấm chỉ vì không có trong danh mục.",
    ],
  },
  {
    id: "9.3.2",
    title: "Tập trung bằng các phương tiện bên ngoài",
    paragraphs: [
      "Việc sử dụng các công cụ bổ sung được cho phép nếu không cản trở trình tự vận hành đã thiết lập.",
      "Người dùng có thể tùy ý sử dụng âm nhạc, ghi chú trên giấy và các phương tiện bên ngoài khác. Công ty không có nghĩa vụ công nhận hiệu quả độc lập của những phương tiện đó là hệ quả của hoạt động \"Thiết bị\".",
    ],
  },
  {
    id: "9.3.3",
    title: "Nâng cao chỉ số một cách giả tạo",
    paragraphs: [
      "Nghiêm cấm cố ý làm sai lệch thông tin được sử dụng để đánh giá hoạt động tập trung.",
      "Hành vi làm sai lệch bao gồm, cụ thể, việc trình bày các chỉ số bịa đặt như kết quả đo lường thực tế. Việc tự đánh giá mức độ tập trung phải được phân biệt với dữ liệu thu thập tự động, nếu dữ liệu đó thực sự tồn tại.",
    ],
  },
  {
    id: "9.3.4",
    title: "Sự tập trung không liên quan đến \"Thiết bị\"",
    paragraphs: [
      "Việc đạt được trạng thái tập trung độc lập với \"Thiết bị\" không được công nhận là hành vi vi phạm, nhưng không nhất thiết được tính là kết quả của Phiên.",
      "Khi không thể xác lập quan hệ nhân quả, kết quả có thể được xác định là độc lập với Phiên. Việc từ chối quy kết kết quả cho \"Thiết bị\" không phủ nhận chính thành tích của Người dùng.",
    ],
  },
  {
    id: "9.3.5",
    title: "Sự tập trung vượt mức thông thường",
    paragraphs: [
      "Sự tập trung vượt quá các chỉ số tiêu chuẩn được giả định có thể phải chịu kiểm tra bổ sung nhằm xác định hiệu quả bất thường.",
      "Một kết quả cao bất thường có thể là căn cứ để đặt thêm câu hỏi làm rõ, nhưng không phải bằng chứng về hành vi thiếu thiện chí. Công ty bảo lưu quyền nghiên cứu mức năng suất mà mình không biết cách đo lường trực tiếp.",
    ],
  },
  {
    id: "9.4.1",
    title: "Quyền tiến hành thử nghiệm độc lập",
    paragraphs: [
      "Người dùng có quyền tự đánh giá hoạt động của \"Thiết bị\" với điều kiện tuân thủ các hạn chế áp dụng.",
      "Việc tiến hành kiểm tra độc lập không cần sự đồng ý trước của Công ty nếu không ảnh hưởng đến quyền của người khác hoặc các hệ thống được bảo vệ. Việc công bố kết luận được cho phép với điều kiện nêu rõ phương pháp đã áp dụng.",
    ],
  },
  {
    id: "9.4.2",
    title: "Yêu cầu đối với phương pháp thử nghiệm độc lập",
    paragraphs: [
      "Những thử nghiệm có kết quả dự kiến được sử dụng trong tranh chấp chính thức phải đáp ứng các yêu cầu tại khoản 12.3.3.",
      "Việc tuân thủ phương pháp là cần thiết để trao cho thử nghiệm tư cách tố tụng được quy định trong Thỏa thuận. Việc không đáp ứng yêu cầu đó không khiến những quan sát cá nhân của Người dùng trở thành không tồn tại.",
    ],
  },
  {
    id: "9.4.3",
    title: "Hạn chế đối với việc sử dụng tiêu chí chưa được phê duyệt",
    paragraphs: [
      "Kết quả thử nghiệm được tiến hành theo phương pháp thay thế có thể không được công nhận là đủ cho việc đánh giá chính thức.",
      "Các tiêu chí thay thế được cho phép nhằm mục đích nghiên cứu với điều kiện nêu rõ giới hạn của chúng. Công ty có quyền không đưa chúng vào sổ đăng ký các chỉ số đã được xác nhận của mình, nhưng không có quyền thay đổi hồi tố những quan sát thực tế.",
    ],
  },
  {
    id: "9.4.4",
    title: "Trình tự trình bày kết quả tiêu cực",
    paragraphs: [
      "Người dùng có quyền thông báo về các kết quả tiêu cực, nhưng việc phân loại chính thức những kết quả đó được thực hiện theo các quy tắc đã thiết lập.",
      "Kết quả tiêu cực có thể được tiếp nhận để xem xét trước khi hoàn tất việc phân loại. Việc trì hoãn xác lập tư cách chính thức không có nghĩa là Người dùng phải coi kết quả tiêu cực là tích cực.",
    ],
  },
  {
    id: "9.4.5",
    title: "Hệ quả của các thử nghiệm không xác nhận hiệu quả",
    paragraphs: [
      "Việc không xác nhận được hiệu quả trong thử nghiệm độc lập không hủy bỏ những kết quả đã được công nhận trước đó nếu chưa thực hiện thủ tục xem xét lại tương ứng.",
      "Việc xem xét lại đòi hỏi phải xác định chính xác những kết luận trước đó nào chịu ảnh hưởng của thử nghiệm mới. Giả định về việc duy trì hiệu lực của tài liệu không phải là giả định về tính xác thực khoa học của nội dung tài liệu đó.",
    ],
  },
  {
    id: "9.5.1",
    title: "Khái niệm không hành động trái quy định",
    paragraphs: [
      "Không hành động được hiểu là việc không thực hiện hành động đã được quy định khi có nghĩa vụ phải thực hiện hành động đó.",
      "Để công nhận việc không hành động là hành vi vi phạm, cần xác lập nghĩa vụ áp dụng và khả năng hợp lý để thực hiện nghĩa vụ đó. Bản thân việc chuột hoặc bàn phím không có chuyển động không cấu thành hành vi vi phạm.",
    ],
  },
  {
    id: "9.5.2",
    title: "Không hành động như hành vi vi phạm nghĩa vụ tập trung",
    paragraphs: [
      "Việc không thực hiện những biện pháp cần thiết để duy trì sự tập trung có thể vi phạm nghĩa vụ được quy định tại khoản 3.2.2.",
      "Nội dung nghĩa vụ được xác định có xét đến những trường hợp xao nhãng được phép và các ngoại lệ khác theo Thỏa thuận. Việc Công ty không có khả năng đo lường sự chú ý không tạo ra bằng chứng về việc không có sự chú ý.",
    ],
  },
  {
    id: "9.5.3",
    title: "Phân biệt việc không hành động được phép và bị cấm",
    paragraphs: [
      "Việc không thực hiện hành động được cho phép nếu không cản trở việc thực hiện các nghĩa vụ đã thiết lập.",
      "Người dùng có thể bất động trong khi vẫn tiến hành hoạt động tư duy mãnh liệt, còn việc liên tục nhấn nút có thể diễn ra mà không có hoạt động tư duy đó. Vì vậy, sự bất động có thể quan sát không đồng nhất với trạng thái thụ động bên trong.",
    ],
  },
  {
    id: "9.5.4",
    title: "Không hành động khi không có hành động bắt buộc",
    paragraphs: [
      "Nếu không có hành động cụ thể nào được quy định, việc không thực hiện hành động đó tự nó không được công nhận là hành vi vi phạm.",
      "Công ty không có quyền yêu cầu thực hiện một hành động chưa được xác định chỉ để sau đó công nhận việc không thực hiện hành động ấy là hành vi vi phạm. Khi không có nghĩa vụ áp dụng, có thể lập kết luận rằng không tồn tại đối tượng của hành vi không hành động.",
    ],
  },
  {
    id: "9.5.5",
    title: "Giả định về sự không đầy đủ của những nỗ lực thụ động",
    paragraphs: [
      "Khi không đạt được kết quả, hành vi thụ động của Người dùng có thể trở thành căn cứ để kiểm tra mức độ đầy đủ của những nỗ lực đã bỏ ra.",
      "Việc kiểm tra được cho phép khi có những tình tiết cụ thể, nhưng không thay thế bằng chứng về sự thiếu đầy đủ của nỗ lực. Quyền không đạt được kết quả của Người dùng vẫn được duy trì khi Người dùng thực hiện các yêu cầu áp dụng một cách thiện chí.",
    ],
  },
  {
    id: "9.6.1",
    title: "Khái niệm lách các hạn chế",
    paragraphs: [
      "Lách hạn chế được hiểu là những hành động nhằm đạt được kết quả bị cấm thông qua việc tuân thủ về mặt hình thức một số yêu cầu riêng lẻ.",
      "Việc đánh giá hành vi lách hạn chế đòi hỏi phải xác lập mục đích, trình tự hành động và hạn chế cụ thể. Bản thân việc tuân thủ các quy tắc về mặt hình thức không được công nhận là hành vi lạm dụng.",
    ],
  },
  {
    id: "9.6.2",
    title: "Sử dụng các phương thức tương tác thay thế",
    paragraphs: [
      "Nghiêm cấm sử dụng những phương thức điều khiển không được quy định nhằm lách các hạn chế kỹ thuật.",
      "Những phương thức không được quy định có thể bao gồm các hành động nhằm thay đổi cơ chế kiểm tra của phần mềm. Các chức năng thông thường của trình duyệt không trở thành bị cấm chỉ vì Công ty chưa liệt kê từng chức năng theo tên gọi.",
    ],
  },
  {
    id: "9.6.3",
    title: "Lách hạn chế thông qua việc giải thích",
    paragraphs: [
      "Người dùng không có quyền viện dẫn những mâu thuẫn do mình cố tình tạo ra trong cách giải thích riêng nhằm tránh thực hiện nghĩa vụ.",
      "Việc phát hiện mâu thuẫn trong văn bản không bị cấm; chỉ việc sử dụng cách giải thích mà Người dùng biết rõ là sai nhằm lách một nghĩa vụ cụ thể, khi đã được chứng minh, mới có thể bị coi là không được phép. Bản thân việc yêu cầu giải thích không cấu thành hành vi vi phạm.",
    ],
  },
  {
    id: "9.6.4",
    title: "Lách hạn chế khi cơ chế kỹ thuật tương ứng không tồn tại",
    paragraphs: [
      "Nỗ lực lách một hạn chế pháp lý đã được thiết lập có thể được đánh giá độc lập với sự tồn tại của cơ chế kỹ thuật tương ứng.",
      "Nếu hạn chế chỉ tồn tại dưới dạng quy tắc ứng xử, nỗ lực lách hạn chế được đánh giá dựa trên những hành động đã thể hiện. Không thể coi một cơ chế là đã bị vượt qua về mặt kỹ thuật khi sự tồn tại của cơ chế đó chưa được xác lập.",
    ],
  },
  {
    id: "9.6.5",
    title: "Lách hạn chế qua nhiều bước",
    paragraphs: [
      "Một chuỗi hành động được phép về mặt hình thức có thể được xem là một nỗ lực lách hạn chế thống nhất nếu mục đích tương ứng đã được xác lập.",
      "Tổng thể các hành động được đánh giá có xét đến mối liên hệ giữa chúng, chứ không chỉ dựa trên số lượng. Năm lần nhấn nút được phép không biến thành hành động thứ sáu bị cấm nếu không xác lập được căn cứ riêng biệt.",
    ],
  },
  {
    id: "9.7.1",
    title: "Các căn cứ chung để cấp ngoại lệ",
    paragraphs: [
      "Công ty có thể quy định các ngoại lệ đối với một số hạn chế riêng lẻ khi có đủ căn cứ.",
      "Ngoại lệ chỉ có hiệu lực trong phạm vi điều kiện được nêu rõ. Việc có khả năng yêu cầu cấp phép không đồng nghĩa với sự tồn tại của chức năng kỹ thuật mà yêu cầu cấp phép đó hướng đến.",
    ],
  },
  {
    id: "9.7.2",
    title: "Trình tự yêu cầu cấp phép",
    paragraphs: [
      "Người dùng phải cung cấp thông tin về hành động dự kiến và lý do cần có ngoại lệ.",
      "Trong đơn yêu cầu, hành động có thể được mô tả là hành động dự kiến nếu khả năng thực hiện chưa được xác lập. Công ty có quyền yêu cầu làm rõ, nhưng không được đòi hỏi bằng chứng rằng hành động xin cấp phép trước đã được thực hiện.",
    ],
  },
  {
    id: "9.7.3",
    title: "Cấp phép đối với những hành động có khả năng không thể thực hiện",
    paragraphs: [
      "Đơn yêu cầu có thể liên quan đến hành động mà khả năng thực hiện về mặt kỹ thuật chưa được xác lập.",
      "Giấy phép xác nhận sự đồng ý đối với một hành vi xác định trong phạm vi Thỏa thuận, nhưng không xác nhận khả năng thực hiện hành vi đó trong thực tế. Một văn bản cho phép điều không thể thực hiện vẫn là một văn bản, còn điều không thể thực hiện vẫn là điều không thể thực hiện.",
    ],
  },
  {
    id: "9.7.4",
    title: "Chấp thuận trước đối với hành động không xảy ra",
    paragraphs: [
      "Giấy phép có thể được cấp đối với một hành động mà sau đó Người dùng không thực hiện.",
      "Việc cấp chấp thuận không đặt lên Người dùng nghĩa vụ thực hiện hành động đã được chấp thuận, trừ khi có quy định rõ ràng khác. Một hành động không xảy ra có thể được cấp số đăng ký, nhưng không thể có tư cách là sự kiện đã xảy ra.",
    ],
  },
  {
    id: "9.7.5",
    title: "Tư cách pháp lý của giấy phép chưa được sử dụng",
    paragraphs: [
      "Việc không sử dụng giấy phép đã được cấp không hủy bỏ sự kiện cấp phép và có thể được xem xét khi giải quyết các yêu cầu tiếp theo.",
      "Sổ đăng ký có thể duy trì bản ghi về giấy phép chưa được sử dụng. Yêu cầu mới được xem xét độc lập, ngay cả khi hành động đã được cho phép trước đó vẫn chưa có bằng chứng về khả năng thực hiện.",
    ],
  },
  {
    id: "9.8.1",
    title: "Các căn cứ chung để công nhận hành vi vi phạm",
    paragraphs: [
      "Hành vi vi phạm được xác lập khi có những tình tiết xác nhận việc không tuân thủ một yêu cầu cụ thể.",
      "Khi xác định hành vi vi phạm, phải nêu rõ điều khoản cụ thể, hành vi đã được xác lập và những bằng chứng hiện có. Việc không thể xác lập ít nhất một yếu tố cần thiết không được thay thế bằng sự nghi ngờ chung chung.",
    ],
  },
  {
    id: "9.8.2",
    title: "Giả định về trách nhiệm đối với hành động đã được xác lập",
    paragraphs: [
      "Sau khi sự kiện thực hiện hành động bị cấm được xác nhận, Người dùng phải chịu những hệ quả đã quy định nếu không xác lập được căn cứ miễn trách nhiệm.",
      "Các tình tiết miễn trách nhiệm được xem xét về nội dung, bao gồm cả việc không có khả năng thực hiện nghĩa vụ. Giả định về trách nhiệm không áp dụng đối với những hành động mà sự kiện thực hiện chưa được xác lập.",
    ],
  },
  {
    id: "9.8.3",
    title: "Đánh giá những hành vi vi phạm được giả định",
    paragraphs: [
      "Hành vi vi phạm được giả định có thể trở thành căn cứ để kiểm tra, nhưng không được coi tương đương với sự kiện đã được chứng minh.",
      "Đối với hành vi vi phạm được giả định, có thể mở cuộc kiểm tra với việc nêu rõ các căn cứ. Bản thân việc mở cuộc kiểm tra không xác nhận lỗi và không làm thay đổi tư cách của sự kiện được giả định.",
    ],
  },
  {
    id: "9.8.4",
    title: "Nghĩa vụ cung cấp lời giải thích",
    paragraphs: [
      "Người dùng có thể được đề nghị cung cấp lời giải thích về những tình tiết của hành vi vi phạm đã được xác lập.",
      "Việc từ chối cung cấp lời giải thích tự nguyện không đồng nghĩa với việc thừa nhận hành vi vi phạm, trừ khi pháp luật hoặc Thỏa thuận quy định hệ quả được phép khác. Người dùng không có nghĩa vụ giải thích những suy nghĩ mà Công ty không biết nội dung.",
    ],
  },
  {
    id: "9.8.5",
    title: "Hệ quả của việc không thể xác định người có lỗi",
    paragraphs: [
      "Khi không có đủ thông tin, vấn đề trách nhiệm có thể tiếp tục ở trạng thái chưa được giải quyết cho đến khi hoàn tất thủ tục đã quy định.",
      "Việc không xác định được người có lỗi được ghi nhận như một kết quả độc lập của quá trình xem xét. Công ty có quyền tiếp tục thủ tục đã quy định, nhưng không có quyền quy trách nhiệm cho Người dùng đầu tiên có thể tiếp cận chỉ nhằm đóng hồ sơ.",
    ],
  },
] satisfies AgreementSection;
