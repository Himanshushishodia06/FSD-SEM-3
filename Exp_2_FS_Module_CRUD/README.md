# Experiment 2: CRUD Operations with the Node.js `fs` Module

This project uses only Node.js built-in modules. It creates `sample.txt`, reads it, appends content and reads the updated file, then deletes it and verifies that it no longer exists.

## Run

From the repository root:

```bash
cd Exp_2_FS_Module_CRUD
node Exp_2_fs_crud.js
```

## Step-by-step output

- **Create:** `Create: sample.txt created.`
- **Read:** `Read: This is the initial content.`
- **Update:** `Update: appended new content.`, followed by the updated file contents:
  ```text
  Updated content:
  This is the initial content.
  This content was appended.
  ```
- **Delete and verify:** `Delete: sample.txt deleted.` and `Verify: sample.txt no longer exists.`

## Actual console output

Captured by running `node Exp_2_fs_crud.js`:

```text
Create: sample.txt created.
Read: This is the initial content.
Update: appended new content.
Updated content:
This is the initial content.
This content was appended.
Delete: sample.txt deleted.
Verify: sample.txt no longer exists.
```

The same captured output is saved in `Exp_2_output.txt`.
