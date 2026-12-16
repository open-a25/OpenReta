"""Setzt im fertigen Binär-Manifest android:foregroundServiceType ein.
Das alte android.jar (API 23) kennt das Attribut nicht, deshalb steht im Quell-Manifest android:maxRecents
als Platzhalter; hier wird dessen Ressourcen-ID durch die von foregroundServiceType ersetzt."""
import struct, sys, zipfile, shutil
OLD, NEW = 0x01010446, 0x01010599
apk = sys.argv[1]
z = zipfile.ZipFile(apk); data = bytearray(z.read('AndroidManifest.xml'))
pos, done = 8, 0
while pos < len(data):
    typ, hsize, size = struct.unpack_from('<HHI', data, pos)
    if typ == 0x0180:
        for off in range(pos + hsize, pos + size, 4):
            if struct.unpack_from('<I', data, off)[0] == OLD:
                struct.pack_into('<I', data, off, NEW); done += 1
    pos += size
assert done == 1, done
tmp = apk + '.tmp'
with zipfile.ZipFile(tmp, 'w') as out:
    for info in z.infolist():
        out.writestr(info, bytes(data) if info.filename == 'AndroidManifest.xml' else z.read(info.filename))
z.close(); shutil.move(tmp, apk); print('foregroundServiceType gesetzt')
