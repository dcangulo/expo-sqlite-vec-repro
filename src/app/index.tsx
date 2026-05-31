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
            console.log(extension); //  LOG  {"entryPoint": "sqlite3_vec_init", "libPath": null}
            await db.loadExtensionAsync(extension.libPath, extension.entryPoint);
          } catch (e) {
            console.error(e);
            //  ERROR  [Error: The 1st argument cannot be cast to type String
            // → Caused by: Conversion from JavaScript value of type 'null' to native 'String' failed] Error: The 1st argument cannot be cast to type String
            // → Caused by: Conversion from JavaScript value of type 'null' to native 'String' failed
          }
        }}
      >
        Press me
      </Text>
    </View>
  );
}
