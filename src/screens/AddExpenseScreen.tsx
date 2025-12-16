import React, { useState } from 'react';
import { View, StyleSheet, ScrollView } from 'react-native';
import { Text, Button, TextInput, Card, Menu, FAB } from 'react-native-paper';
import * as SQLite from 'expo-sqlite';
import dB from '../database/db';
import { globalStyles } from '../styles/globalStyles';
import { format } from 'date-fns';
import categories from '../data/categories.json';
import { SafeAreaView } from 'react-native-safe-area-context';
import { CameraCapturedPicture, useCameraPermissions } from 'expo-camera';
import CameraViewComponent from '../components/CameraView';


interface Props {
    db?: SQLite.SQLiteDatabase;
    setScreen: React.Dispatch<React.SetStateAction<string>>;
}

const AddExpenseScreen: React.FC<Props> = ({ db, setScreen }) => {

    //(tila)muuttujat   
    const [title, setTitle] = useState<string>("");
    const [amount, setAmount] = useState<string>("");
    const [category, setCategory] = useState<string>("");
    const [dropdownVisible, setDropdownVisible] = useState<boolean>(false);
    const [capturedImage, setCapturedImage] = useState<CameraCapturedPicture | null>(null);
    const [showCamera, setShowCamera] = useState<boolean>(false);
    const [info, setInfo] = useState<string>("");
    const [cameraPermission, requestCameraPermission] = useCameraPermissions();

    const currentDate : string = format(new Date(), 'yyyy-MM-dd');


    //funktiot

    //kulun tallennus tietokantaan
    const handleSave = async () => {
        if (!db || !title || !amount || !category) 
            {return;}

        else {
            const expense: Expense = {
                title : title,
                amount: Number(amount.replace(',', '.')),
                category : category,
                date: currentDate,
                imageUri : capturedImage?.uri ?? undefined
            };

            try {
                await dB.addExpense(db, expense);
                setScreen("overview");
            } catch (err) {
                console.log("Error saving expense: ", err);
            }
        }
    };

    // kameran avaaminen ja luvan kysyminen
    const openCamera = async () : Promise<void> => {
        const permission = await requestCameraPermission();
        if (!permission?.granted) {
            setInfo("Ei lupaa kameran käyttöön.");
            setShowCamera(false);
        } else {
            setInfo("");
            setShowCamera(true);
        }
    };

return (
        <SafeAreaView style={globalStyles.safeArea}>
            {showCamera && (
                <CameraViewComponent
                    onPictureTaken={(picture : CameraCapturedPicture) => {
                    setCapturedImage(picture);
                    setShowCamera(false);
                    setInfo("Kuva otettu!")
                    setTimeout(() => setInfo(""), 2000)
                    }}
                    onClose={() => setShowCamera(false)}
                    cameraPermission={cameraPermission}
                />
            )}
            <ScrollView style={globalStyles.container} contentContainerStyle={{ paddingBottom: 80 }}>
                <View style={globalStyles.container}>
                <Text style={globalStyles.header}>Lisää uusi kulu</Text>
                {info !== "" && (
                <Text style={[globalStyles.subheader, {textAlign: "center"}]}>{info}</Text>
        )}


                <FAB icon="camera" label="Lisää kuva" onPress={() => {setShowCamera(true); openCamera()}} disabled={Boolean(capturedImage)} />

                <Card style={styles.card}>
                    <Card.Content>
                    <TextInput
                        label="Otsikko"
                        value={title}
                        onChangeText={setTitle}
                        style={globalStyles.input}
                    />

                    <TextInput
                        label="Summa (€)"
                        value={amount}
                        onChangeText={setAmount}
                        keyboardType="numeric"
                        style={globalStyles.input}
                    />


                    <Menu
                            visible={dropdownVisible}
                            onDismiss={() => setDropdownVisible(false)}
                            anchor={            
                                    <TextInput
                                        label="Kategoria"
                                        value={category}
                                        onPressIn={() => setDropdownVisible(true)}
                                        style={globalStyles.input}
                                        editable={false}
                                        right={<TextInput.Icon icon="menu-down" onPress={() => setDropdownVisible(!dropdownVisible)}/>}
                                    />}
                    >
                            
                            {categories.map((category : string) => (
                                <Menu.Item
                                        key={category}
                                        onPress={() => {
                                            setCategory(category)
                                            setDropdownVisible(false)
                                        }}
                                        title={category}
                                />
                            ))}
                            </Menu>
                        </Card.Content>
                    </Card>

                    <View style={globalStyles.buttonsContainer}>
                        <Button
                            mode="contained"
                            onPress={handleSave}
                            style={globalStyles.button}
                            >
                            Tallenna
                        </Button>

                        <Button
                            mode="outlined"
                            onPress={() => setScreen("overview")}
                            style={globalStyles.button}
                            >
                            Peruuta
                        </Button>
                    </View>
                </View>
            </ScrollView>
        </SafeAreaView>
    );
};

const styles = StyleSheet.create({
    card: {
        marginTop: 16,
    },
});

export default AddExpenseScreen;
