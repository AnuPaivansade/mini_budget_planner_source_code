import React, { useEffect, useState } from 'react';
import { View, ScrollView, StyleSheet } from 'react-native';
import { Text, Button, List, Divider, Card, Avatar } from 'react-native-paper';
import * as SQLite from 'expo-sqlite';
import dB from '../database/db';
import { globalStyles } from '../styles/globalStyles';
import { format } from 'date-fns';
import { fi } from 'date-fns/locale';
import { SafeAreaView } from 'react-native-safe-area-context';
import categories from '../data/categories.json';


interface Props {
    db?: SQLite.SQLiteDatabase;
    setScreen: React.Dispatch<React.SetStateAction<string>>;
}

const MonthlySummaryScreen: React.FC<Props> = ({ db, setScreen }) => {

    //(tila)muuttujat
    const [expenses, setExpenses] = useState<Expense[]>([]);
    const [budgets, setBudgets] = useState<Budget[]>([]);
    const currentMonth : string = new Date().toISOString().slice(0, 7);
    const formattedMonth : string = format(new Date(), 'MM / yyyy', { locale: fi });


   //funktiot

    //tietokannan sisällön fetchaus aina kun tietokanta tai screen-tilamuuttujan arvo muuttuu
    useEffect(() => {
    if (!db) return;

    const fetchData = async () => {
        try {

            const expense: Expense[] = await dB.getExpensesByMonth(db, currentMonth);
            const budget: Budget[] = await dB.getBudgetsByMonth(db, currentMonth);

            setExpenses(expense);
            setBudgets(budget);
        } catch (err) {
            console.log("Error fetching data: ", err);
        }
    };

        fetchData();
    }, [db, setScreen]
    );

    //funktio, joka tekee budjetin ja toteuman välisen erotuslaskelman
    const getTotalPerCategory = (category: string) =>
        expenses
            .filter((expense : Expense) => expense.category === category)
            .reduce((sum : number, expense : Expense) => sum + expense.amount, 0);
    
  return (
        <SafeAreaView style={globalStyles.safeArea}>
          <ScrollView style={globalStyles.container} contentContainerStyle={{ paddingBottom: 80 }}>
            <Text style={globalStyles.header}>Kuukausiyhteenveto: {formattedMonth}</Text>

            <Card
                style={globalStyles.categoryCard}
                onPress={() => setScreen("listExpenses")}
            >
              <Card.Title
                  title="Kaikki kulut"
                  subtitle="Näytä tapahtumalistaus"
                  left={(props) => <Avatar.Icon {...props} icon="format-list-bulleted" />}
              />
            </Card>
            
            <View style={globalStyles.buttonsContainer}>
              <Button
                mode="contained"
                onPress={() => setScreen("addExpense")}
                style={globalStyles.button}
              >
                Lisää kulu
              </Button>
              <Button
                mode="outlined"
                onPress={() => setScreen("editBudget")}
                style={globalStyles.button}
              >
                Muokkaa budjettia
              </Button>
            </View>



            {categories.map((category : string) => {
              const budget : Budget | undefined = budgets.find((budget : Budget) => budget.category === category)

          
                const amount : number = budget?.amount ?? 0;
                const spent: number = getTotalPerCategory(category);
                const remaining : number = amount - spent;

                return (
                  <View key={category} style={globalStyles.categoryCard}>
                    <List.Section>
                      <List.Subheader style={globalStyles.categoryHeader}>{category}</List.Subheader>
                      <List.Item title="Budjetti" description={`${amount.toFixed(2).replace('.', ',')} €`} />
                      <List.Item title="Kulut" description={`${spent.toFixed(2).replace('.', ',')} €`} />
                      <List.Item title="Jäljellä" description={`${remaining.toFixed(2).replace('.', ',')} €`} />
                    </List.Section>
                    <Divider />
                  </View>
                );

            })}

              {/* Ilmoitus, jos kuluja tai budjettia ei ole vielä lisätty */}
              {expenses.length === 0 && budgets.length === 0 && (
                <Text style={styles.infoText}>
                  Tälle kuukaudelle ei ole vielä lisätty kuluja eikä budjettia.
                </Text>
              )}
              {expenses.length === 0 && budgets.length > 0 && (
                <Text style={styles.infoText}>
                  Tälle kuukaudelle ei ole vielä lisätty kuluja.
                </Text>
              )}
              {expenses.length > 0 && budgets.length === 0 && (
                <Text style={styles.infoText}>
                  Tälle kuukaudelle ei ole vielä määritelty budjettia.
                </Text>
              )}
          </ScrollView>
        </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  infoText: {
    marginTop: 12,
    fontSize: 14,
    color: "#555",
    textAlign: "center",
  },
});


export default MonthlySummaryScreen;