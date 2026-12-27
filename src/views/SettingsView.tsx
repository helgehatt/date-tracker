import { StyleSheet, Switch, View, ViewStyle } from "react-native";
import * as Application from "expo-application";
import MyText from "../components/MyText";
import MyButton from "../components/MyButton";
import React from "react";
import AppDataContext from "../helpers/AppDataContext";
import * as Sharing from "expo-sharing";
import * as FileSystem from "expo-file-system";
import { COLORS } from "../constants";

interface IProps {
  style?: ViewStyle;
}

const SettingsView: React.FC<IProps> = ({ style }) => {
  const { events, sundayFirst, setSundayFirst } =
    React.useContext(AppDataContext);

  const handleExport = async () => {
    const filename = `date-tracker-export-${Date.now()}.json`;
    const fileUri = FileSystem.documentDirectory + filename;
    const contents = JSON.stringify(
      events.map(({ eventId, categoryId, ...event }) => event)
    );

    await FileSystem.writeAsStringAsync(fileUri, contents, {
      encoding: FileSystem.EncodingType.UTF8,
    });

    await Sharing.shareAsync(fileUri, { UTI: "public.item" });

    await FileSystem.deleteAsync(fileUri);
  };

  return (
    <View style={[styles.container, style]}>
      <View style={{ flex: 1 }}>
        <View style={styles.weekStart}>
          <MyText style={{ flexShrink: 1 }}>Start week on Sunday</MyText>
          <Switch
            accessibilityLabel="Start week on Sunday"
            value={sundayFirst}
            onValueChange={setSundayFirst}
          />
        </View>
        <MyButton
          onPress={handleExport}
          title="Export events"
          color={COLORS.dark}
        />
      </View>
      <MyText
        centered
      >{`Version ${Application.nativeApplicationVersion} (Build ${Application.nativeBuildVersion})`}</MyText>
    </View>
  );
};

const styles = StyleSheet.create({
  weekStart: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: 16,
  },
  container: {
    padding: 20,
  },
});

export default SettingsView;
