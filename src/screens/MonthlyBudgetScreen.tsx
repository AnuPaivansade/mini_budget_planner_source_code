import React, { useState, useEffect } from 'react';
import { ScrollView } from 'react-native';
import { Text, TextInput, Button, Card } from 'react-native-paper';
import * as SQLite from 'expo-sqlite';
import dB from '../database/db';
import { globalStyles } from '../styles/globalStyles';
import categories from '../data/categories.json';
import { format } from 'date-fns';
import { fi } from 'date-fns/locale';
import { SafeAreaView } from 'react-native-safe-area-context';

interface Props {
    db?: SQLite.SQLiteDatabase;
    setScreen: React.Dispatch<React.SetStateAction<string>>;
}

const MonthlyBudgetScreen: React.FC<Props> = ({ db, setScreen }) => {

    //(tila)muuttujat
    const currentMonth = new Date().toISOString().slice(0, 7);
    const formattedMonth : string = format(new Date(), 'MM / yyyy', { locale: fi });
    const [budgets, setBudgets] = useState<Budget[]>([]);


    //funktiot

    //budjetin fetchaus aina tietokannan muuttuessa
    useEffect(() => {
        if (!db) {
            return;
        } else {
            const fetchBudgets = async () => {
            try {
                const existingBudgets: Budget[] = await dB.getBudgetsByMonth(db, currentMonth);
                setBudgets(existingBudgets);
            } catch (err) {
                console.log("Error fetching budgets:", err);
            }
            };

            fetchBudgets();
        }

    }, [db]);

    //muutokset käyttäjän tekemään syötteeseen ennen tietokantaan tallentamista
    const handleBudgetChange = (category: string, value: string) => {
        const amount = Number(value.replace(',', '.'));

        let updateBudget : Budget[] = [];
        const isExisting : Budget | undefined = budgets.find((budget : Budget) => budget.category === category);

        if (isExisting) {
            updateBudget = budgets.map((budget : Budget) =>
                budget.category === category ? { ...budget, amount : amount } : budget
            );

        } else {
            updateBudget = [...budgets, { month: currentMonth, category : category, amount : amount}];
        }

        setBudgets(updateBudget);
        };

    // budjetin tallentaminen tietokantaan
    const handleSave = async () => {
        if (!db) {
            return;
        } else {
            try {
                for (let i : number = 0; i < budgets.length; i++) {
                    await dB.addOrUpdateBudget(db, budgets[i]);
                }
                setScreen("overview");
            } catch (err) {
                console.log("Error saving budgets:", err);
            }
        }

    };
    

    return (
        <SafeAreaView style={globalStyles.safeArea}>
            <ScrollView style={globalStyles.container} contentContainerStyle={{ paddingBottom: 80 }}>
                <Text style={globalStyles.header}>Budjetti: {formattedMonth}</Text>
                <Text style={globalStyles.subheader}>Lisää jokaiseen kategoriaan kuukausibudjettisi.</Text>

                {categories.map((category: string) => {
                    const isExisting = budgets.find((budget : Budget) => budget.category === category);
                    return (
                    <Card key={category} style={globalStyles.categoryCard}>
                        <Card.Content>
                            <Text>{category}</Text>
                            <TextInput
                                mode="outlined"
                                keyboardType="numeric"
                                value={isExisting?.amount?.toString() || ""}
                                onChangeText={(value : string) => handleBudgetChange(category, value)}
                                style={globalStyles.input}
                            />
                        </Card.Content>
                    </Card>
                    );
                })}

                <Button mode="contained" onPress={handleSave} style={globalStyles.button}>
                    Tallenna budjetti
                </Button>
            </ScrollView>
        </SafeAreaView>
    );
};

export default MonthlyBudgetScreen;
