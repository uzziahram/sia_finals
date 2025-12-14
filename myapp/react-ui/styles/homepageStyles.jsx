import { StyleSheet } from "react-native";


const homepageStyles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f2f2f2',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    padding: 16,
    backgroundColor: '#4a90e2',
    alignItems: 'center'
  },
  subHeader: {
    backgroundColor: '#f2f2f2',
    flexDirection: 'row',
    alignItems: 'center',
    padding: 6
  },
  headerText: {
    fontSize: 15,
    fontWeight: 'bold',
    color: '#fff',
  },
  content: {
    flex: 1,
  },
  welcomeText: {
    fontSize: 24,
    fontWeight: '600',
    marginBottom: 30,
  },
  footer: {
    padding: 12,
    backgroundColor: '#e1e1e1',
    alignItems: 'center',
  },
  footerText: {
    fontSize: 14,
    color: '#333',
  },
});

export default homepageStyles;