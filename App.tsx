import { StatusBar } from 'expo-status-bar';
import { useEffect, useState } from 'react';
import { Appbar, PaperProvider} from 'react-native-paper';
import * as SQLite from 'expo-sqlite';
import dB from './src/database/db';
import { StyleSheet } from 'react-native';
import MonthlySummaryScreen from './src/screens/MonthlySummaryScreen';
import AddExpenseScreen from './src/screens/AddExpenseScreen';
import MonthlyBudgetScreen from './src/screens/MonthlyBudgetScreen';
import ExpenseListScreen from './src/screens/ExpenseListScreen';
import { SafeAreaProvider } from 'react-native-safe-area-context';

interface AppContentProps {
  screen : string;
  db? : SQLite.SQLiteDatabase
  setScreen : React.Dispatch<React.SetStateAction<string>>;
}

const AppContent: React.FC<AppContentProps> = ({screen, setScreen, db}) => {


    //näkymien ohjaaminen
    switch (screen) {
      case "overview":
        return <MonthlySummaryScreen db={db} setScreen={setScreen}/>;
      case "addExpense":
        return <AddExpenseScreen db={db} setScreen={setScreen}/>;
      case "editBudget":
        return <MonthlyBudgetScreen db={db} setScreen={setScreen}/>;
      case "listExpenses":
        return <ExpenseListScreen db={db} setScreen={setScreen}/>;
      default:
        return <MonthlySummaryScreen db={db} setScreen={setScreen}/>;
  }
};

const App : React.FC = () : React.ReactElement => {


  //tilamuuttujat
  const [db, setDb] = useState<SQLite.SQLiteDatabase>();
  const [screen, setScreen] = useState<string>("overview");


  //funktiot
  useEffect(() => {
    const initiateDatabase = async () => {
      try {
        const database = await dB.openDatabase();
        await dB.createTables(database);
        setDb(database);

      } catch (err) {
        console.log("Error during initialization of database: ", err);
      }
    };

    initiateDatabase();
  }, []);
    
  return (
    <SafeAreaProvider>
      <PaperProvider>
        <Appbar.Header style={styles.appBar}>
            <Appbar.Content title="MINI-budjettisovellus" titleStyle={styles.appBarTitle}/>
        </Appbar.Header>

        <AppContent screen={screen} setScreen={setScreen} db={db}/>
        <StatusBar/>
      </PaperProvider>
    </SafeAreaProvider>
  );
};

export const styles = StyleSheet.create({
  appBar: {
    backgroundColor: '#1E88E5',
    elevation: 4,
  },

  appBarTitle: {
    fontSize: 20,
    fontWeight: '600',
    color: '#fff',
    letterSpacing: 0.5,
  }
}
)

export default App;