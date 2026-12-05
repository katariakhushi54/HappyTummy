import subprocess
import sys

# Try to install qrcode if missing
try:
    import qrcode
except ImportError:
    subprocess.check_call([sys.executable, "-m", "pip", "install", "qrcode[pil]"])
    import qrcode

url = "https://cravewalabite.in/menu.html"

# Generate QR code
qr = qrcode.QRCode(
    version=1,
    error_correction=qrcode.constants.ERROR_CORRECT_H,
    box_size=20,
    border=4,
)
qr.add_data(url)
qr.make(fit=True)

# Create an image from the QR Code instance
img = qr.make_image(fill_color="#0a0a0a", back_color="#ffffff")
img.save("menu-qr-code.png")
print("Generated menu-qr-code.png")
