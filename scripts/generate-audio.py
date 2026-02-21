#!/usr/bin/env python3
"""Generate MP3 audio files for all Vietnamese vocabulary words using edge-tts."""

import asyncio
import edge_tts
import os

VOICE = "vi-VN-HoaiMyNeural"  # Vietnamese female voice (warm, clear)
# Alternative: "vi-VN-NamMinhNeural" (male)
RATE = "-10%"  # Slightly slower for learners
OUTPUT_DIR = os.path.join(os.path.dirname(__file__), "..", "public", "audio")

# All words from data/packs.ts — id: vietnamese text
WORDS = {
    # Greetings
    "g1": "Xin chào",
    "g2": "Cảm ơn",
    "g3": "Tạm biệt",
    "g4": "Vâng",
    "g5": "Không",
    "g6": "Làm ơn",
    "g7": "Xin lỗi",
    "g8": "Bạn khỏe không?",
    "g9": "Chào buổi sáng",
    "g10": "Chúc ngủ ngon",
    # Numbers
    "n1": "Một",
    "n2": "Hai",
    "n3": "Ba",
    "n4": "Bốn",
    "n5": "Năm",
    "n6": "Sáu",
    "n7": "Bảy",
    "n8": "Tám",
    "n9": "Chín",
    "n10": "Mười",
    # Colors
    "c1": "Đỏ",
    "c2": "Xanh dương",
    "c3": "Vàng",
    "c4": "Xanh lá",
    "c5": "Trắng",
    "c6": "Đen",
    "c7": "Cam",
    "c8": "Hồng",
    "c9": "Tím",
    "c10": "Nâu",
    # Family
    "f1": "Mẹ",
    "f2": "Ba",
    "f3": "Bà",
    "f4": "Ông",
    "f5": "Chị",
    "f6": "Anh",
    "f7": "Em bé",
    "f8": "Dì",
    "f9": "Chú",
    "f10": "Bạn",
    # Food & Drinks
    "fd1": "Cơm",
    "fd2": "Nước",
    "fd3": "Gà",
    "fd4": "Cá",
    "fd5": "Trứng",
    "fd6": "Bánh mì",
    "fd7": "Trái cây",
    "fd8": "Sữa",
    "fd9": "Ngon",
    "fd10": "Đói",
    # Animals
    "a1": "Chó",
    "a2": "Mèo",
    "a3": "Chim",
    "a4": "Cá",
    "a5": "Bướm",
    "a6": "Bò",
    "a7": "Ngựa",
    "a8": "Heo",
    "a9": "Gà",
    "a10": "Ếch",
    # Body Parts
    "b1": "Đầu",
    "b2": "Mắt",
    "b3": "Mũi",
    "b4": "Miệng",
    "b5": "Tai",
    "b6": "Tay",
    "b7": "Chân",
    "b8": "Tim",
    "b9": "Bụng",
    "b10": "Tóc",
    # At Bà's House
    "bh1": "Dạ",
    "bh2": "Ăn cơm chưa?",
    "bh3": "Cẩn thận nhé",
    "bh4": "Lại đây",
    "bh5": "Ngồi xuống",
    "bh6": "Ăn thêm đi",
    "bh7": "Con yêu Bà",
    "bh8": "Kể chuyện",
    "bh9": "Ngủ đi",
    "bh10": "Ngoan nhé",
    # Vietnamese Celebration
    "ce1": "Phở",
    "ce2": "Chả giò",
    "ce3": "Bánh mì",
    "ce4": "Trà sữa",
    "ce5": "Bánh chưng",
    "ce6": "Karaoke",
    "ce7": "Một hai ba dô!",
    "ce8": "Tiệc",
    "ce9": "Lì xì",
    "ce10": "Chúc mừng năm mới",
    # Common Phrases
    "p1": "Cái này là gì?",
    "p2": "Ở đâu?",
    "p3": "Bao nhiêu tiền?",
    "p4": "Anh yêu em",
    "p5": "Đi thôi!",
    "p6": "Tôi không biết",
    "p7": "Đợi chút",
    "p8": "Xin lỗi",
    "p9": "Không sao",
    "p10": "Tên tôi là",
    # Feelings
    "fe1": "Vui",
    "fe2": "Buồn",
    "fe3": "Đói",
    "fe4": "Trời ơi!",
    "fe5": "Bực mình",
    "fe6": "Sợ",
    "fe7": "Mệt",
    "fe8": "Hào hứng",
    "fe9": "Ngại",
    "fe10": "Tự hào",
    # Around the Nhà
    "nh1": "Bếp",
    "nh2": "Phòng tắm",
    "nh3": "Bàn",
    "nh4": "Chổi",
    "nh5": "Dép",
    "nh6": "Nấu ăn",
    "nh7": "Cửa",
    "nh8": "Cửa sổ",
    "nh9": "Giường",
    "nh10": "Nhà",
}


async def generate_audio(word_id: str, text: str):
    output_path = os.path.join(OUTPUT_DIR, f"{word_id}.mp3")
    if os.path.exists(output_path):
        print(f"  Skipping {word_id} (exists)")
        return

    communicate = edge_tts.Communicate(text, VOICE, rate=RATE)
    await communicate.save(output_path)
    print(f"  ✓ {word_id}: {text}")


async def main():
    os.makedirs(OUTPUT_DIR, exist_ok=True)
    print(f"Generating {len(WORDS)} audio files with voice: {VOICE}\n")

    # Process in batches of 10 to avoid rate limiting
    items = list(WORDS.items())
    for i in range(0, len(items), 10):
        batch = items[i : i + 10]
        tasks = [generate_audio(wid, text) for wid, text in batch]
        await asyncio.gather(*tasks)

    print(f"\nDone! {len(WORDS)} files in {OUTPUT_DIR}")


if __name__ == "__main__":
    asyncio.run(main())
