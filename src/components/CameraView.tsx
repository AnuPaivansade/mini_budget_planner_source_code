import React, { useState, useRef } from 'react';
import { View, StyleSheet } from 'react-native';
import { Text, FAB } from 'react-native-paper';
import { CameraCapturedPicture, CameraView, PermissionResponse } from 'expo-camera';
import { SafeAreaView } from 'react-native-safe-area-context';
import { globalStyles } from '../styles/globalStyles';

interface CameraViewProps {
    onPictureTaken: (picture: CameraCapturedPicture) => void;
    onClose: () => void;
    cameraPermission: PermissionResponse | null;
}

const CameraViewComponent: React.FC<CameraViewProps> = ({ onPictureTaken, onClose, cameraPermission }) => {
    const [info, setInfo] = useState<string>("");
    const cameraRef : any = useRef<CameraView>(null);

    const takePhoto = async () : Promise<void> => {
        if (!cameraRef.current) {
            return;
        } else {
            try {
            setInfo("Odota hetki...");
            const kuva: CameraCapturedPicture = await cameraRef.current.takePictureAsync();
            setInfo("");
            onPictureTaken(kuva);
            } catch (e : any) {
                setInfo("Kuvan ottaminen epäonnistui.");
            }

        }
    };

    return (
        <SafeAreaView style={globalStyles.safeArea}>
            {!cameraPermission?.granted 
            ? (
                <View style={globalStyles.container}>
                    {(info !== "")
                        ? <Text style={{ color : "#fff"}}>{info}</Text>
                        : null
                    }
                </View>
            ) : (
                <View style={globalStyles.container}>
                <CameraView style={styles.camera} ref={cameraRef} facing={"back"} />

                <View style={StyleSheet.absoluteFill}>
                    {info && <Text style={styles.infoText}>{info}</Text>}
                    <FAB 
                        style={styles.fab1} 
                        icon ="camera"
                        label="Ota kuva"
                        onPress={() => takePhoto()}/>
                    <FAB 
                        style={styles.fab2}
                        icon="camera"
                        label="Sulje"
                        onPress={() => onClose()}
                    />
                </View>
                </View>
            )}
        </SafeAreaView>
    );
};

const styles = StyleSheet.create({
    camera: {
        alignItems: "center",
        justifyContent: "center",
        width: "100%",
        height: "100%"
    },
    infoText: {
        color: "#fff",
        fontSize: 16,
        textAlign: "center",
        marginBottom: 10,
    },
    fab1: {
        position: "absolute",
        right: 16,
        bottom: 80,
    },

    fab2: {
        position: "absolute",
        right: 16,
        bottom: 16, 
    }
});

export default CameraViewComponent;
