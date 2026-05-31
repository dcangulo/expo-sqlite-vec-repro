import * as SQLite from 'expo-sqlite';
import { Text, View } from 'react-native';

export default function HomeScreen() {
  return (
    <View style={{ flex: 1, paddingTop: 100, backgroundColor: 'white' }}>
      <Text
        onPress={async () => {
          const db = await SQLite.openDatabaseAsync('sample.db');
          try {
            const extension = SQLite.bundledExtensions['sqlite-vec'];
            console.log(extension); //   LOG  {"entryPoint": "sqlite3_vec_init", "libPath": "/Users/davidangulo/Library/Developer/CoreSimulator/Devices/BF8E684F-54CB-4881-8FA1-DBA23F3F29D1/data/Containers/Bundle/Application/AA7DB55A-3081-4A43-9BDC-B8A8E473121D/StickerSmash.app/Frameworks/vec.framework/vec"}
            await db.loadExtensionAsync(extension.libPath, extension.entryPoint);
          } catch (e) {
            console.error(e);
          }
        }}
      >
        Press me
      </Text>
    </View>
  );
}
