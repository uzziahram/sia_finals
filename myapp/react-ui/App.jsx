
import { StatusBar, StyleSheet, useColorScheme, View, Button, Text, TouchableHighlight } from 'react-native';
import { useEffect, useState } from 'react';
import { SafeAreaProvider, SafeAreaView, } from 'react-native-safe-area-context';
import Ionicons from '@react-native-vector-icons/ionicons';

import homepageStyles from './styles/homepageStyles';
import EmployeeList from './components/EmployeeList';
import FilterModal from './components/FilterModal'
import AddEmployeeModal from './components/AddEmployeeModal';


function App() {
  const isDarkMode = useColorScheme() === 'dark';

  return (
    <SafeAreaProvider>
      <StatusBar barStyle={isDarkMode ? 'light-content' : 'dark-content'} />
      <SafeAreaView style={styles.container}>
         <AppContent />
      </SafeAreaView>
    </SafeAreaProvider>
  );
}


function AppContent() {
  const [employeeModal, setEmployeeModal] = useState(false)
  const [openfilterModal, setOpenFilterModal] = useState(false)

  const [reRenderEmployeesList, setReRenderEmployeeList] = useState(true)
  const [departmentFilter, setDeparmentFilter] = useState(0)

  
  useEffect(() => {
    if(employeeModal === false){
        setReRenderEmployeeList(!reRenderEmployeesList)
    }
  }, [employeeModal])

  return (
    <View style={styles.container}>

      {/* Header */}
      <View style={homepageStyles.header}>
        <Text style={homepageStyles.headerText}>Employees & Departments</Text>
          <View style={{flexDirection: 'row', gap: 5}}>
            <TouchableHighlight 
              underlayColor={'#ff5252ff'}
              onPress={() => { setEmployeeModal(true) }}   
              style={styles.button}
            >
              <Ionicons name="add" size={20} />
            </TouchableHighlight>

            <TouchableHighlight 
              underlayColor={'#ff5252ff'}
              onPress={() => { setOpenFilterModal(true) }}   
              style={styles.button}
            >
              <Ionicons name="filter-outline" size={20} />
            </TouchableHighlight>
          </View>
          
        
      </View>


      {/* Body */}
      <View style={homepageStyles.content}>
        <EmployeeList refresh={reRenderEmployeesList} departmentFilter={departmentFilter}/>
      </View>
      
      <AddEmployeeModal
        isOpen={employeeModal}
        onClose={() => setEmployeeModal(false)}
      />

      <FilterModal
        isOpen={openfilterModal}
        onClose={() => setOpenFilterModal(false)}
        selectDepartment={setDeparmentFilter}
      />


    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  button: {
    backgroundColor: '#ff5252ff',
    padding: 1,
    borderRadius: 3,
    alignItems: 'center',
    justifyContent: 'center',
    width: 40,
    height: 40,
  },  
});

export default App;
