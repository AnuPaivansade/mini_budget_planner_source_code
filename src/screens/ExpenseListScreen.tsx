import React, { useEffect, useState } from 'react';
import { ScrollView, StyleSheet, View, Image } from 'react-native';
import { Text, Card, Button, Dialog, Divider, Portal } from 'react-native-paper';
import { SafeAreaView } from 'react-native-safe-area-context';
import * as SQLite from 'expo-sqlite';
import dB from '../database/db';
import { globalStyles } from '../styles/globalStyles';
import { format, parseISO } from 'date-fns';
import { fi } from 'date-fns/locale';

interface Props {
    db?: SQLite.SQLiteDatabase;
    setScreen: React.Dispatch<React.SetStateAction<string>>;
}

const ExpenseListScreen: React.FC<Props> = ({ db, setScreen }) => {

    //(tila)muuttujat
    const [expenses, setExpenses] = useState<Expense[]>([]);
    const [selectedExpense, setSelectedExpense] = useState<Expense | null>(null);
    const [dialogVisible, setDialogVisible] = useState<boolean>(false);


    //funktiot


    //kululistauksen fetchaus aina, kun tietokannan sisältö muuttuu
    useEffect(() => {
        if (!db) return;

        const fetchExpenses = async () => {
            try {
                const data: Expense[] = await dB.getAllExpenses(db);
                const sorted : Expense[] = data.slice().reverse();
                setExpenses(sorted);
            } catch (err) {
                console.log("Error fetching expenses:", err);
            }
        };

        fetchExpenses();
    }, [db]);

    //dialogin avaus
    const handlePressExpense = (expense: Expense) => {
        setSelectedExpense(expense);
        setDialogVisible(true);
    };

    return (
        <SafeAreaView style={globalStyles.safeArea}>
            <ScrollView style={globalStyles.container} contentContainerStyle={{ paddingBottom: 80 }}>
                <Text style={globalStyles.header}>Kulut</Text>
                <Text style={globalStyles.subheader}>
                    Klikkaa kulua nähdäksesi tarkemmat tiedot
                </Text>

                {expenses.length === 0 && (
                    <Text style={styles.emptyText}>
                        Ei vielä lisättyjä kuluja.
                    </Text>
                )}

                {expenses.map((expense: Expense) => (
                      <Card 
                        style={globalStyles.categoryCard}
                        onPress={() => handlePressExpense(expense)}
                        key={expense.id}>
                        <Card.Content>
                            <View style={styles.row}>
                                <Text style={styles.textStrong}>
                                    {expense.category}
                                </Text>
                                <Text style={styles.textStrong}>
                                    {expense.amount.toFixed(2).replace('.', ',')} €
                                </Text>
                            </View>
                            <Text style={styles.date}>
                                {format(parseISO(expense.date), 'dd.MM.yyyy', { locale: fi })}
                            </Text>
                        </Card.Content>
                      </Card>
                ))}

                <View style={globalStyles.buttonsContainer}>
                  <Button
                      mode="outlined"
                      onPress={() => setScreen("overview")}
                      style={globalStyles.button}
                      >
                      Palaa etusivulle
                  </Button>
                </View>

                {/* Expense Detail Dialog */}
                {selectedExpense && (
                  <Portal>
                    <Dialog visible={dialogVisible} onDismiss={() => {setDialogVisible(false); setSelectedExpense(null)}} style={styles.dialog}>
                      <Card>
                        {selectedExpense!.imageUri && (
                          <Image source={{ uri: selectedExpense.imageUri }} style={styles.expenseImage} />
                        )}
                        <Card.Content style={styles.dialogContent}>
                          <Text style={styles.title}>{selectedExpense!.title}</Text>
                          <Text style={styles.dateText}>
                            {format(parseISO(selectedExpense!.date), 'dd.MM.yyyy', { locale: fi })}
                          </Text>
                          <Divider style={{ marginVertical: 8 }} />
                          <Text style={styles.amount}>{selectedExpense!.amount.toFixed(2).replace('.', ',')} €</Text>
                        </Card.Content>
                        <Card.Actions style={styles.actions}>
                          <Button mode="contained" onPress={() => {setDialogVisible(false); setSelectedExpense(null)}}>
                            Sulje
                          </Button>
                        </Card.Actions>
                      </Card>
                    </Dialog>
                  </Portal>
                )}
            </ScrollView>
        </SafeAreaView>
    );
};

const styles = StyleSheet.create({
    row: {
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "center",
    },

    textStrong: {
        fontSize: 16,
        fontWeight: 600,
    },

    date: {
        marginTop: 6,
        fontSize: 13,
        color: "#555",
    },

    emptyText: {
        marginTop: 24,
        textAlign: "center",
        color: "#555",
    },

    expenseImage: {
      width: "100%",
      height: 200,
      resizeMode: "cover",
    },

    dialog: {
      margin: 0,
    },

    dialogContent: {
      paddingVertical: 16,
      paddingHorizontal: 12,
      backgroundColor: "#f5f5f5",
    },

  title: {
    fontSize: 20,
    fontWeight: "bold",
    marginBottom: 6,
  },

  dateText: {
    fontSize: 16,
    color: "#555",
    marginBottom: 12,
  },

  amount: {
    fontSize: 18,
    fontWeight: 600,
  },

  actions: {
    justifyContent: "flex-end",
    paddingHorizontal: 12,
    paddingBottom: 12,
  },
});

export default ExpenseListScreen;
