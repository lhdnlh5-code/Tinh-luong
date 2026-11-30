<!DOCTYPE html>
<html lang="vi">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Tính Lương Cá Nhân</title>
    <!-- Tailwind CSS -->
    <script src="https://cdn.tailwindcss.com"></script>
    <!-- Google Fonts: Inter -->
    <link rel="preconnect" href="https://fonts.googleapis.com">
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
    <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&display=swap" rel="stylesheet">
    <!-- FontAwesome Icons -->
    <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css">
    <style>
        body {
            font-family: 'Inter', sans-serif;
            background-color: #f1f5f9;
            color: #0f172a;
            -webkit-tap-highlight-color: transparent;
        }
        ::-webkit-scrollbar {
            width: 6px;
            height: 6px;
        }
        ::-webkit-scrollbar-track {
            background: #f1f5f9;
        }
        ::-webkit-scrollbar-thumb {
            background: #cbd5e1;
            border-radius: 9999px;
        }
        ::-webkit-scrollbar-thumb:hover {
            background: #94a3b8;
        }
        .input-box:focus-within {
            border-color: #0284c7;
            box-shadow: 0 0 0 3px rgba(2, 132, 199, 0.12);
        }
    </style>
</head>
<body class="min-h-screen flex flex-col">

    <!-- Thông báo Toast -->
    <div id="toast-container" class="fixed top-4 right-4 z-50 flex flex-col gap-2 pointer-events-none max-w-[90vw]"></div>

    <!-- Header -->
    <header class="bg-gradient-to-r from-sky-800 via-cyan-800 to-teal-800 text-white shadow-md sticky top-0 z-30">
        <div class="max-w-6xl mx-auto px-3 sm:px-6 py-3.5 flex flex-wrap items-center justify-between gap-3">
            <div class="flex items-center gap-3">
                <div class="w-10 h-10 rounded-xl bg-white/15 flex items-center justify-center text-lg border border-white/20">
                    <i class="fa-solid fa-calculator text-cyan-200"></i>
                </div>
                <div>
                    <h1 class="text-lg sm:text-xl font-bold tracking-tight">Tính Lương Cá Nhân</h1>
                    <p class="text-xs text-cyan-100/90">Miễn phí • Chuẩn bảng lương Excel • Tương thích mọi thiết bị</p>
                </div>
            </div>

            <!-- Nhóm nút thao tác nhanh -->
            <div class="flex flex-wrap items-center gap-2">
                <button type="button" onclick="saveSettingsToLocal()" class="px-3 py-2 rounded-xl bg-white/15 hover:bg-white/25 active:scale-95 transition text-xs sm:text-sm font-semibold flex items-center gap-1.5 border border-white/20">
                    <i class="fa-solid fa-floppy-disk"></i>
                    <span>Lưu cài đặt trình duyệt</span>
                </button>
