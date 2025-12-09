# Prisma EBUSY Error Fix Guide

This is a common Windows issue where Prisma's binary files get locked by other processes.

## Solution 1: Use Docker (RECOMMENDED - Easiest)

Docker completely avoids Windows file locking issues:

```powershell
# 1. Make sure Docker Desktop is running
# 2. From the root directory:
cd D:\workspace\lip-sync
docker-compose up --build
```

This runs everything in containers and you won't have any file lock issues.

## Solution 2: Use WSL (Windows Subsystem for Linux)

If you have WSL installed:

```bash
# Open WSL terminal
cd /mnt/d/workspace/lip-sync/backend-core
npm install
npx prisma generate
```

WSL doesn't have the same file locking issues as Windows.

## Solution 3: Close Everything and Restart

1. **Close Cursor/VS Code completely** (not just the window - check Task Manager)
2. **Close all File Explorer windows** in the project directory
3. **Close any terminals** that might have the directory open
4. **Restart your computer** (this releases all file locks)
5. **Open a fresh PowerShell** (not in Cursor)
6. Run:
   ```powershell
   cd D:\workspace\lip-sync\backend-core
   npx prisma generate
   ```

## Solution 4: Use Prisma Binary Cache (Advanced)

Set environment variable to use a different location:

```powershell
$env:PRISMA_ENGINES_MIRROR="https://binaries.prisma.sh"
$env:PRISMA_SKIP_POSTINSTALL_GENERATE="true"
npm install
npx prisma generate
```

## Solution 5: Manual Binary Download

1. Download Prisma engines manually from: https://github.com/prisma/prisma-engines/releases
2. Extract to `node_modules/@prisma/engines/`
3. Run `npx prisma generate`

## Why This Happens

Windows locks DLL/EXE files when:
- An IDE (Cursor/VS Code) has the folder open
- File Explorer has the directory open  
- Antivirus is scanning the files
- A Node process is still running
- Windows Defender is scanning

## Best Practice

**Use Docker** - It's the most reliable solution and matches production environments.

