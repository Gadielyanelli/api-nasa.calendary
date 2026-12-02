import React from 'react';
import { View, ActivityIndicator, ScrollView, Text, Image } from 'react-native';

import { styles } from './styles';
import useFetch from './useFetch'; 

export default function Index() {  
  const { data, carga } = useFetch(); 
  const datos = data[0] as { date: string; explanation: string; title: string; hdurl: string } | undefined; 

  if (carga) { 
    return (
      <View style={styles.cargandoContainer}>
        <ActivityIndicator size="large" color="#3ceb25" />
      </View>
    );
  }

  return ( 
    <View style={styles.container}> 
      <ScrollView>
        <View style={styles.headerRow}> 
          <Image source={require('../../assets/images/favicon-192.png')} style={styles.logo} />
      
        </View>
        <View style={styles.card}> 
          <Text style={styles.date}>{datos?.date}</Text> 
          <Text style={styles.value}>{datos?.title}</Text>
          <Image source={{ uri: datos?.hdurl }} style={styles.image} />
        </View>
      </ScrollView>
    </View>
  );
}
