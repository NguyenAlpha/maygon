// Trang "Vấn đề thường gặp": mỗi mục là một trang /van-de/<slug>, kèm một ô trên trang chủ.
// Khách tìm theo vấn đề đang gặp, không tìm "tối ưu Windows". Thêm trang mới: thêm một mục vào mảng này.

export type SelfHelpStep = {
  title: string;
  steps: string[];
  // Lệnh để khách chép, hiện trong khung code.
  commands?: string[];
  // Dẫn sang trang vấn đề khác.
  link?: { href: string; label: string };
};

export type Problem = {
  slug: string;
  // Ô trên trang chủ và trang /van-de.
  card: { title: string; body: string };
  title: string;
  description: string;
  signs: string[];
  causesTitle?: string;
  causes: string[];
  selfHelp: SelfHelpStep[];
  avoid: string[];
  callUs: string[];
  note?: string;
  // Gói đề xuất (id trong site.ts) hoặc "single" cho xử lý lẻ.
  offer: string[] | "single";
};

export const problems: Problem[] = [
  {
    slug: "o-c-day",
    card: {
      title: "Ổ C đầy đỏ",
      body: "Không biết cái gì đang chiếm chỗ, xoá bừa thì sợ mất dữ liệu.",
    },
    title: "Ổ C đầy đỏ: tự dọn an toàn, và khi nào nên nhờ người",
    description:
      "Ổ C báo đỏ làm máy chậm, Windows không cập nhật được. Cách tự giải phóng dung lượng an toàn trên Windows 10/11, những thứ không nên xoá, và khi nào nên nhờ Máy Gọn dọn từ xa.",
    signs: [
      "Thanh ổ C trong This PC chuyển màu đỏ",
      "Windows báo không đủ dung lượng để cập nhật",
      "Máy chậm dần, mở app lâu, lưu file báo lỗi",
      "Vừa dọn xong vài hôm lại đầy",
    ],
    causes: [
      "File tạm, bản cập nhật Windows cũ và thùng rác chưa dọn",
      "Thư mục Tải về (Downloads), video, ảnh nằm hết trong ổ C",
      "Dữ liệu của app trong thư mục AppData: Zalo, trình duyệt, game launcher có thể chiếm hàng chục GB",
      "Rác của phần mềm đã gỡ nhưng không xoá hết",
      "Máy lập trình: Docker, WSL, cache công cụ phình to dần",
    ],
    selfHelp: [
      {
        title: "Xem cái gì đang chiếm chỗ",
        steps: [
          "Mở Cài đặt (Settings) → Hệ thống (System) → Lưu trữ (Storage).",
          "Windows chia dung lượng theo nhóm: ứng dụng, tệp tạm thời, tài liệu, ảnh... Bấm vào từng nhóm để xem chi tiết.",
        ],
      },
      {
        title: "Xoá tệp tạm thời",
        steps: [
          "Trong Lưu trữ, chọn Tệp tạm thời (Temporary files).",
          "Đọc kỹ từng mục trước khi tích. Bỏ chọn Tải về (Downloads) nếu trong đó còn file bạn cần.",
          "Bấm Xoá tệp (Remove files).",
        ],
      },
      {
        title: "Bật tự động dọn",
        steps: [
          "Trong Lưu trữ, bật Bộ cảm biến lưu trữ (Storage Sense) để Windows tự xoá tệp tạm và dọn thùng rác định kỳ.",
        ],
      },
      {
        title: "Gỡ app không dùng",
        steps: [
          "Cài đặt → Ứng dụng (Apps) → Ứng dụng đã cài đặt (Installed apps), sắp xếp theo kích thước.",
          "Gỡ app lâu rồi không dùng bằng nút Gỡ cài đặt (Uninstall), không xoá thư mục bằng tay.",
        ],
      },
      {
        title: "Chuyển file cá nhân sang chỗ khác",
        steps: [
          "Video, ảnh, file tải về có thể chuyển sang ổ D, ổ cứng ngoài hoặc OneDrive.",
          "Muốn đổi hẳn nơi lưu thư mục Tải về: chuột phải thư mục Downloads → Properties → Location → Move.",
        ],
      },
    ],
    avoid: [
      "Xoá file trong C:\\Windows, System32, WinSxS hoặc thư mục bạn không biết là gì",
      "Xoá tay pagefile.sys, hiberfil.sys",
      "Dùng app “dọn registry”, “tăng tốc 1 click” tải trên mạng",
      "Xoá thư mục của app thay vì gỡ cài đặt",
    ],
    callUs: [
      "Đã dọn theo các bước trên mà ổ C vẫn đỏ",
      "Không biết thư mục nào đang chiếm hàng chục GB, có xoá được không",
      "Muốn biết rác của phần mềm đã gỡ còn bao nhiêu: báo cáo khám của Máy Gọn đếm được",
    ],
    offer: ["don-sau"],
  },
  {
    slug: "may-cham",
    card: {
      title: "Máy chậm, bật máy phải chờ lâu",
      body: "Mở app cũng đơ, dù đã chạy app dọn dẹp mấy lần.",
    },
    title: "Máy tính chậm, khởi động lâu: nguyên nhân và cách tự kiểm tra",
    description:
      "Máy Windows chậm dần, bật máy phải chờ, mở app đơ. Cách tự kiểm tra nguyên nhân bằng Task Manager, tắt bớt app tự chạy, và nói thật khi nào chậm là do phần cứng.",
    signs: [
      "Bật máy vài phút mới dùng được",
      "Mở trình duyệt, Word, Excel phải chờ",
      "Quạt kêu to dù chỉ mở vài app",
      "Task Manager báo Disk hoặc Memory gần 100%",
    ],
    causes: [
      "Quá nhiều phần mềm tự chạy khi bật máy",
      "Ổ C gần đầy",
      "Phần mềm chạy ngầm, kể cả dấu vết của phần mềm đã gỡ",
      "Phần mềm quảng cáo, tiện ích trình duyệt lạ",
      "Máy còn dùng ổ cứng HDD hoặc chỉ có 4 GB RAM: đây là giới hạn phần cứng, dọn chỉ đỡ một phần",
    ],
    selfHelp: [
      {
        title: "Xem cái gì đang làm máy chậm",
        steps: [
          "Nhấn Ctrl + Shift + Esc để mở Task Manager.",
          "Ở tab Processes, bấm vào cột CPU, Memory, Disk để xem app nào đang chiếm nhiều nhất.",
        ],
      },
      {
        title: "Tắt bớt app tự chạy",
        steps: [
          "Trong Task Manager, chọn tab Startup apps.",
          "Chuột phải app không cần chạy ngay khi bật máy → Disable. Không tắt driver âm thanh, touchpad, phần mềm diệt virus.",
        ],
      },
      {
        title: "Thỉnh thoảng chọn Restart thay vì Shut down",
        steps: [
          "Windows bật sẵn Khởi động nhanh (Fast startup) nên Shut down không làm mới hoàn toàn. Chọn Restart để máy chạy lại từ đầu.",
        ],
      },
      {
        title: "Chế độ năng lượng cho laptop",
        steps: [
          "Cài đặt → Hệ thống → Nguồn và pin (Power & battery) → Chế độ năng lượng (Power mode) → chọn Best performance khi cắm sạc.",
        ],
      },
      {
        title: "Giải phóng ổ C",
        steps: ["Ổ C gần đầy cũng làm máy chậm rõ rệt."],
        link: { href: "/van-de/o-c-day", label: "Xem cách dọn ổ C an toàn" },
      },
    ],
    avoid: [
      "Cài thêm app “tăng tốc”, “dọn RAM”: thường chạy ngầm và làm máy chậm hơn",
      "Tắt Windows Update hoặc Windows Security để “cho nhẹ”",
      "Tắt app tự chạy mà không biết nó là gì",
    ],
    callUs: [
      "Đã tắt bớt app tự chạy mà máy vẫn chậm",
      "Không biết tiến trình nào là của phần mềm gì",
      "Muốn biết chậm do phần mềm hay phần cứng trước khi quyết định nâng cấp",
    ],
    note: "Nếu khám thấy máy chậm do ổ HDD hoặc thiếu RAM, Máy Gọn nói trước và không nhận gói dọn. Nâng cấp SSD, RAM thì bạn mang ra cửa hàng sửa máy.",
    offer: ["co-ban", "don-sau"],
  },
  {
    slug: "go-phan-mem-con-sot",
    card: {
      title: "Gỡ phần mềm rồi vẫn còn sót",
      body: "Vẫn tự chạy khi mở máy, vẫn nằm trong menu chuột phải, còn thư mục rác.",
    },
    title: "Gỡ phần mềm rồi vẫn còn sót: rác nằm ở đâu và cách dọn",
    description:
      "Đã gỡ phần mềm nhưng vẫn thấy nó tự chạy, còn trong menu chuột phải, còn thư mục rác. Những chỗ phần mềm hay để lại dấu vết trên Windows và cách tự kiểm tra an toàn.",
    signs: [
      "Phần mềm đã gỡ vẫn hiện trong danh sách tự chạy",
      "Menu chuột phải còn mục của phần mềm cũ",
      "Còn thư mục mang tên phần mềm trong Program Files hoặc AppData",
      "Bật máy thỉnh thoảng hiện lỗi “không tìm thấy file”",
    ],
    causes: [
      "Trình gỡ cài đặt của nhiều phần mềm không xoá dữ liệu người dùng và cấu hình",
      "Tác vụ hẹn giờ, service, mục khởi động được tạo riêng nên không bị gỡ theo",
      "Xoá thư mục bằng tay thay vì gỡ cài đặt, phần đăng ký trong Windows vẫn còn",
    ],
    selfHelp: [
      {
        title: "Luôn gỡ bằng Cài đặt",
        steps: [
          "Cài đặt → Ứng dụng → Ứng dụng đã cài đặt → bấm dấu ba chấm cạnh app → Gỡ cài đặt.",
          "Không xoá thư mục cài đặt bằng tay.",
        ],
      },
      {
        title: "Kiểm tra mục tự chạy",
        steps: ["Mở Task Manager (Ctrl + Shift + Esc) → Startup apps. Mục mang tên phần mềm đã gỡ thì chọn Disable."],
      },
      {
        title: "Tìm thư mục còn sót",
        steps: [
          "Nhấn Windows + R, gõ %AppData% rồi Enter. Làm tương tự với %LocalAppData% và %ProgramData%.",
          "Thư mục mang đúng tên phần mềm đã gỡ thì xoá được. Không chắc thì đổi tên thêm chữ _old, dùng vài ngày thấy ổn mới xoá.",
        ],
      },
      {
        title: "Kiểm tra tác vụ hẹn giờ",
        steps: [
          "Nhấn Windows + R, gõ taskschd.msc rồi Enter.",
          "Trong Task Scheduler Library, tác vụ mang tên phần mềm đã gỡ thì chuột phải → Disable.",
        ],
      },
    ],
    avoid: [
      "Dùng app dọn registry",
      "Xoá service hoặc tác vụ hẹn giờ không rõ của phần mềm nào",
      "Xoá thư mục chỉ vì tên lạ: nhiều thư mục là của Windows hoặc driver",
    ],
    callUs: [
      "Còn dấu vết ở nhiều chỗ, không biết mục nào xoá an toàn",
      "Menu chuột phải, service của phần mềm cũ không gỡ được",
      "Muốn biết chính xác còn bao nhiêu rác và chiếm bao nhiêu dung lượng",
    ],
    offer: ["don-sau"],
  },
  {
    slug: "loi-office-onedrive-update",
    card: {
      title: "Lỗi Office, OneDrive, Windows Update",
      body: "Không mở được, không đồng bộ, cập nhật mãi không xong.",
    },
    title: "Lỗi Office, OneDrive, Windows Update: tự sửa trước khi nhờ người",
    description:
      "Word, Excel không mở được, OneDrive không đồng bộ, Windows Update báo lỗi hoặc chạy mãi không xong. Các bước tự sửa an toàn trên Windows 10/11.",
    signs: [
      "Word, Excel báo lỗi khi mở hoặc tự tắt",
      "Office đòi đăng nhập, báo sản phẩm chưa kích hoạt",
      "Biểu tượng OneDrive có dấu X đỏ hoặc dừng đồng bộ",
      "Windows Update báo lỗi, tải mãi không xong, cập nhật xong lại hoàn tác",
    ],
    causes: [
      "File cài đặt Office bị hỏng sau cập nhật",
      "Đăng nhập nhầm tài khoản Microsoft không có bản quyền Office",
      "OneDrive hết dung lượng (gói miễn phí chỉ có 5 GB)",
      "Ổ C không đủ chỗ để tải bản cập nhật",
      "Bản Office hoặc Windows crack bị lỗi khi cập nhật",
    ],
    selfHelp: [
      {
        title: "Sửa Office bị lỗi",
        steps: [
          "Cài đặt → Ứng dụng → Ứng dụng đã cài đặt → tìm Microsoft 365 hoặc Microsoft Office → dấu ba chấm → Sửa đổi (Modify).",
          "Chọn Quick Repair trước. Không được thì chọn Online Repair, cần mạng và mất lâu hơn.",
        ],
      },
      {
        title: "Office đòi đăng nhập, chưa kích hoạt",
        steps: [
          "Vào account.microsoft.com/services bằng tài khoản bạn dùng trong Office để xem tài khoản đó có gói Office nào không.",
          "Nhiều trường hợp chỉ là đăng nhập nhầm tài khoản: trong Word chọn File → Account → Sign out, rồi đăng nhập lại đúng tài khoản.",
        ],
      },
      {
        title: "OneDrive không đồng bộ",
        steps: [
          "Bấm biểu tượng đám mây OneDrive ở góc màn hình để xem thông báo lỗi, và xem dung lượng OneDrive còn trống không.",
          "Thử đặt lại OneDrive: nhấn Windows + R, dán lệnh dưới đây rồi Enter. File của bạn không bị xoá, OneDrive sẽ đồng bộ lại từ đầu.",
        ],
        commands: ["%localappdata%\\Microsoft\\OneDrive\\onedrive.exe /reset"],
      },
      {
        title: "Windows Update lỗi",
        steps: [
          "Giải phóng ổ C trước: bản cập nhật cần vài GB trống.",
          "Khởi động lại máy (Restart) rồi thử lại.",
          "Chạy trình khắc phục sự cố: Cài đặt → Hệ thống → Khắc phục sự cố (Troubleshoot) → Trình khắc phục sự cố khác (Other troubleshooters) → Windows Update.",
        ],
      },
    ],
    avoid: [
      "Tải “tool kích hoạt” hoặc Office crack để sửa lỗi bản quyền: dễ nhiễm mã độc và lỗi tiếp",
      "Tắt hẳn Windows Update",
      "Xoá thư mục OneDrive khi chưa chắc file đã đồng bộ lên mây",
    ],
    callUs: [
      "Đã làm theo các bước trên mà vẫn lỗi",
      "Cần chuyển sang Office hợp pháp: dùng Microsoft 365 nếu đã có, hoặc bộ văn phòng miễn phí",
      "Windows Update lỗi kéo dài nhiều tháng",
    ],
    note: "Máy Gọn không cài hay kích hoạt phần mềm lậu.",
    offer: "single",
  },
  {
    slug: "don-rac-may-lap-trinh",
    card: {
      title: "Máy lập trình đầy dần",
      body: "Docker, cache VS Code chiếm hàng chục GB, gõ lệnh chạy nhầm phiên bản.",
    },
    title: "Dọn rác máy lập trình: Docker, WSL, node_modules, cache công cụ",
    description:
      "Máy lập trình Windows đầy dần vì Docker, WSL, node_modules và cache của npm, pip, Gradle, VS Code. Lệnh kiểm tra và dọn an toàn, và những phần nên để người làm.",
    signs: [
      "Xoá image Docker rồi mà ổ C không trống thêm",
      "Hàng chục project cũ, mỗi cái một thư mục node_modules",
      "Gõ python, node ra phiên bản khác với bản vừa cài",
      "VS Code, Cursor chậm, thư mục cấu hình nặng hàng GB",
    ],
    causes: [
      "Docker Desktop và WSL lưu dữ liệu trong file đĩa ảo .vhdx. File này tự lớn lên nhưng không tự nhỏ lại khi bạn xoá image",
      "Cache của npm, pnpm, pip, Gradle, Maven, NuGet tích lại qua nhiều năm",
      "Extension cũ và dữ liệu workspace của VS Code và các bản fork",
      "Cài Python, Node, Java nhiều phiên bản bằng nhiều cách khác nhau làm PATH rối",
    ],
    selfHelp: [
      {
        title: "Docker",
        steps: [
          "Xem Docker đang chiếm bao nhiêu, rồi dọn container đã dừng, image không dùng và build cache. Đọc kỹ thông báo trước khi gõ y.",
        ],
        commands: ["docker system df", "docker system prune"],
      },
      {
        title: "Cache công cụ",
        steps: ["Các lệnh sau chỉ xoá cache tải về, công cụ tự tải lại khi cần."],
        commands: ["npm cache clean --force", "pnpm store prune", "pip cache purge"],
      },
      {
        title: "node_modules của project cũ",
        steps: [
          "npkill liệt kê mọi thư mục node_modules kèm dung lượng, chọn cái nào xoá cái đó. Mở lại project thì chạy cài đặt lại.",
        ],
        commands: ["npx npkill"],
      },
      {
        title: "Kiểm tra lệnh nhiều phiên bản",
        steps: ["Trong PowerShell, gõ các lệnh dưới đây. Dòng đầu tiên là bản đang được dùng."],
        commands: ["where.exe python", "where.exe node"],
      },
    ],
    avoid: [
      "Xoá thẳng file .vhdx của Docker hoặc WSL: mất toàn bộ container, image và distro Linux",
      "Xoá thư mục .gradle, .m2, .nuget khi đang build dở",
      "Sửa PATH hệ thống khi chưa sao lưu",
    ],
    callUs: [
      "Muốn thu nhỏ file đĩa ảo của Docker, WSL sau khi dọn",
      "PATH rối, nhiều phiên bản cài bằng nhiều cách (installer, winget, Scoop, nvm, pyenv)",
      "Muốn dọn cả máy mà không làm hỏng môi trường đang chạy",
    ],
    offer: ["dev"],
  },
  {
    slug: "may-moi-cai-dat",
    card: {
      title: "Máy mới, hoặc vừa cài lại Windows",
      body: "Cần cài đủ phần mềm, gõ tiếng Việt, máy in, email, OneDrive.",
    },
    title: "Máy mới hoặc vừa cài lại Windows: cần cài đặt những gì",
    description:
      "Danh sách việc cần làm khi có máy Windows mới hoặc vừa cài lại: cập nhật, gõ tiếng Việt, phần mềm, sao lưu, điểm khôi phục. Tự làm theo danh sách hoặc để Máy Gọn cài từ xa.",
    signs: [
      "Vừa mua laptop mới, máy chưa có gì",
      "Vừa cài lại Windows, cần cài lại mọi thứ",
      "Máy mới có sẵn nhiều phần mềm dùng thử của hãng",
    ],
    causesTitle: "Vì sao nên cài đặt cẩn thận từ đầu",
    causes: [
      "Tải phần mềm từ trang lạ dễ kèm quảng cáo, phần mềm rác",
      "Bấm Next liên tục khi cài là cách phần mềm rác vào máy",
      "Chưa bật sao lưu thì máy hỏng là mất dữ liệu",
    ],
    selfHelp: [
      {
        title: "Cập nhật Windows",
        steps: [
          "Cài đặt → Windows Update → Check for updates. Cập nhật đến khi hết bản mới, xem thêm mục Optional updates để cài driver.",
        ],
      },
      {
        title: "Gõ tiếng Việt",
        steps: [
          "Windows có sẵn bàn phím tiếng Việt kiểu Telex: Cài đặt → Thời gian và ngôn ngữ (Time & language) → Ngôn ngữ và khu vực (Language & region) → thêm Tiếng Việt.",
          "Muốn dùng Unikey hoặc EVKey thì tải từ trang chính thức của phần mềm.",
        ],
      },
      {
        title: "Cài phần mềm bằng winget",
        steps: [
          "winget có sẵn trong Windows 10/11, tải phần mềm từ nguồn chính thức, không kèm quảng cáo. Mở PowerShell rồi gõ, ví dụ:",
        ],
        commands: ["winget search zalo", "winget install Google.Chrome"],
      },
      {
        title: "Bật sao lưu",
        steps: [
          "Mở cài đặt OneDrive → Đồng bộ và sao lưu (Sync and backup) → Quản lý sao lưu (Manage back up) để sao lưu Desktop, Documents, Pictures.",
        ],
      },
      {
        title: "Tạo điểm khôi phục",
        steps: [
          "Gõ “restore point” vào ô tìm kiếm → Create a restore point → chọn ổ C → Configure → bật Turn on system protection.",
          "Bấm Create để tạo điểm khôi phục đầu tiên khi máy còn sạch.",
        ],
      },
    ],
    avoid: [
      "Tải phần mềm từ trang chia sẻ, trang crack",
      "Bấm Next liên tục khi cài mà không đọc các ô tích sẵn",
      "Cài nhiều phần mềm diệt virus cùng lúc: Windows Security có sẵn là đủ với đa số người dùng",
    ],
    callUs: [
      "Không có thời gian ngồi cài từng thứ",
      "Cần cài máy in, email công ty, phần mềm học tập hoặc làm việc",
      "Muốn máy mới gọn từ đầu, gỡ phần mềm dùng thử của hãng",
    ],
    offer: "single",
  },
];

export function getProblem(slug: string): Problem | undefined {
  return problems.find((problem) => problem.slug === slug);
}
