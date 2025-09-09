import * as FileSystem from "expo-file-system";

export async function clearFileSystemCache() {
  const dirs = [FileSystem.cacheDirectory, FileSystem.documentDirectory];

  for (const dir of dirs) {
    if (!dir) continue;

    try {
      const items = await FileSystem.readDirectoryAsync(dir);

      await Promise.all(
        items.map((name) =>
          FileSystem.deleteAsync(`${dir}${name}`, { idempotent: true })
        )
      );
    } catch (err) {
      console.warn(`Erro ao limpar ${dir}:`, err);
    }
  }
}
