# GitHub ga Push Qilish Yo'riqnomasi

## Muammo
GitHub ga push qilish uchun autentifikatsiya kerak.

## Yechim: Personal Access Token ishlatish

### 1-qadam: Token yarating
1. https://github.com/settings/tokens ga o'ting
2. "Generate new token (classic)" tugmasini bosing
3. Token nomini kiriting (masalan: "Linguist Project")
4. "repo" scope ni tanlang (checkbox ni belgilang)
5. Pastga scroll qilib "Generate token" tugmasini bosing
6. Token ni nusxalab oling (keyin ko'rsatilmaydi!)

### 2-qadam: Push qiling
Terminalda quyidagi buyruqni bajaring:

```powershell
git push -u origin main
```

**Kerak bo'lganda:**
- Username: `gozalxonraximova45-cpu`
- Password: Token ni yoping (GitHub paroli emas!)

## Yoki: GitHub CLI ishlatish

Agar GitHub CLI o'rnatilgan bo'lsa:

```powershell
gh auth login
```

Keyin:

```powershell
git push -u origin main
```

## Muammo bo'lsa
- Token to'g'ri yaratilganligini tekshiring
- `repo` scope tanlanganligini tekshiring
- Token vaqtida tugallanmaganligini tekshiring

