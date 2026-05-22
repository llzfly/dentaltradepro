#!/usr/bin/env python3
"""
牙贸通图标生成器 - 纯手工生成PNG（无第三方依赖）
生成 16x16, 48x48, 128x128 三种尺寸的PNG图标
"""

import struct
import zlib
import os

def create_png(width, height, pixels):
    """
    pixels: list of (r, g, b, a) for each pixel, row by row
    """
    def chunk(chunk_type, data):
        c = chunk_type + data
        crc = struct.pack('>I', zlib.crc32(c) & 0xffffffff)
        return struct.pack('>I', len(data)) + c + crc

    # PNG signature
    sig = b'\x89PNG\r\n\x1a\n'

    # IHDR
    ihdr_data = struct.pack('>IIBBBBB', width, height, 8, 6, 0, 0, 0)
    # 8-bit RGBA
    ihdr = chunk(b'IHDR', ihdr_data)

    # IDAT - image data
    raw = b''
    for y in range(height):
        raw += b'\x00'  # filter byte: None
        for x in range(width):
            idx = (y * width + x) * 4
            r, g, b, a = pixels[idx:idx+4]
            raw += bytes([r, g, b, a])
    
    compressed = zlib.compress(raw)
    idat = chunk(b'IDAT', compressed)

    # IEND
    iend = chunk(b'IEND', b'')

    return sig + ihdr + idat + iend


def draw_icon(width, height, scale=1):
    """绘制牙贸通图标：绿色背景 + 白色牙科符号"""
    pixels = [0] * (width * height * 4)
    
    def set_pixel(x, y, r, g, b, a=255):
        if 0 <= x < width and 0 <= y < height:
            idx = (y * width + x) * 4
            pixels[idx] = r
            pixels[idx+1] = g
            pixels[idx+2] = b
            pixels[idx+3] = a

    def fill_rect(x1, y1, x2, y2, r, g, b, a=255):
        for yy in range(max(0, y1), min(height, y2+1)):
            for xx in range(max(0, x1), min(width, x2+1)):
                set_pixel(xx, yy, r, g, b, a)

    def fill_circle(cx, cy, radius, r, g, b, a=255):
        for yy in range(max(0, int(cy-radius)), min(height, int(cy+radius)+1)):
            for xx in range(max(0, int(cx-radius)), min(width, int(cx+radius)+1)):
                if (xx - cx)**2 + (yy - cy)**2 <= radius**2:
                    set_pixel(xx, yy, r, g, b, a)

    def draw_text_dental(cx, cy, size, r, g, b):
        """用方块拼出简化'D'字母形状"""
        s = int(size * scale)
        x0 = int(cx - s*2)
        y0 = int(cy - s*3)
        # D shape - 左侧竖线 + 右侧弧形
        for yy in range(y0, y0 + s*6):
            # 左竖线
            for xx in range(x0, x0 + s):
                set_pixel(xx, yy, r, g, b)
            # 右弧形 (半圆）
            for xx in range(x0 + s, x0 + s*3):
                dist = ((xx - (x0 + s)) ** 2 + (yy - (y0 + s*3)) ** 2) ** 0.5
                if s <= dist <= s * 2.2:
                    set_pixel(xx, yy, r, g, b)

    # 绿色圆角背景
    bg_r, bg_g, bg_b = 29, 158, 117  # #1D9E75
    for y in range(height):
        for x in range(width):
            # 圆角矩形背景
            corner_r = int(min(width, height) * 0.2)
            in_rect = True
            # 左上角
            if x < corner_r and y < corner_r:
                if (x - corner_r)**2 + (y - corner_r)**2 > corner_r**2:
                    in_rect = False
            # 右上角
            if x >= width - corner_r and y < corner_r:
                if (x - (width - corner_r))**2 + (y - corner_r)**2 > corner_r**2:
                    in_rect = False
            # 左下角
            if x < corner_r and y >= height - corner_r:
                if (x - corner_r)**2 + (y - (height - corner_r))**2 > corner_r**2:
                    in_rect = False
            # 右下角
            if x >= width - corner_r and y >= height - corner_r:
                if (x - (width - corner_r))**2 + (y - (height - corner_r))**2 > corner_r**2:
                    in_rect = False
            if in_rect:
                set_pixel(x, y, bg_r, bg_g, bg_b, 255)
            else:
                set_pixel(x, y, 0, 0, 0, 0)

    # 白色牙科十字标志（简化）
    cx, cy = width // 2, height // 2
    arm = int(min(width, height) * 0.25 * scale)
    thickness = max(1, int(min(width, height) * 0.08 * scale))
    
    # 竖线（牙科十字）
    for yy in range(cy - arm*2, cy + arm):
        for xx in range(cx - thickness, cx + thickness + 1):
            set_pixel(xx, yy, 255, 255, 255, 255)
    
    # 横线
    for yy in range(cy - thickness, cy + thickness + 1):
        for xx in range(cx - arm, cx + arm*2):
            set_pixel(xx, yy, 255, 255, 255, 255)

    # 左上角小方块（代表"科技"感）
    for i in range(int(3 * scale)):
        for j in range(int(3 * scale)):
            px = int(width * 0.22) + i
            py = int(height * 0.22) + j
            set_pixel(px, py, 255, 255, 255, 200)

    return pixels


def main():
    base = r"C:\Users\david\WorkBuddy\2026-05-22-task-2\dental-trade-pro\icons"
    
    for size in [16, 48, 128]:
        scale = max(1, size / 48)
        pixels = draw_icon(size, size, scale)
        png_data = create_png(size, size, pixels)
        path = os.path.join(base, f"icon{size}.png")
        with open(path, 'wb') as f:
            f.write(png_data)
        print(f"Generated: {path} ({len(png_data)} bytes)")

if __name__ == '__main__':
    main()
