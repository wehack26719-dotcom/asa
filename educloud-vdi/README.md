# EduCloud OS — VirtualBox VDI

## Download & Reassemble

The VDI is split into 4 parts (50 MB each). Reassemble with:

**Windows (PowerShell):**
```powershell
$parts = Get-ChildItem "EduCloudOS.vdi.part*" | Sort-Object Name
$out = [System.IO.File]::OpenWrite("EduCloudOS.vdi")
foreach ($p in $parts) {
    $bytes = [System.IO.File]::ReadAllBytes($p.FullName)
    $out.Write($bytes, 0, $bytes.Length)
}
$out.Close()
```

**Mac / Linux:**
```bash
cat EduCloudOS.vdi.part* > EduCloudOS.vdi
```

## Use in VirtualBox

1. Reassemble the VDI using the command above
2. VirtualBox → **New**
3. Name: `EduCloud OS` / Type: `Linux` / Version: `Debian (64-bit)`
4. RAM: **4096 MB**
5. Use an existing hard disk → select `EduCloudOS.vdi`
6. Settings → System → Motherboard → enable **EFI** ← required
7. Start

## What's Inside

- Base: **Debian 12 (bookworm)**
- Kernel: **Linux 6.1.0-50-amd64**
- Desktop: Openbox + LightDM + Chromium
- Apps: EduBrowser, EduNotes, EduSlides, EduShell
- First boot shows OOBE school enrollment screen
